import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import worker from "../src/index.js";

const URL_ = "https://www.cybersecurityos.net/api/contact";
const realFetch = globalThis.fetch;
let sent, verdict, env;

beforeEach(() => {
  sent = [];
  verdict = { success: true, action: "contact", hostname: "www.cybersecurityos.net" };
  globalThis.fetch = async () => Response.json(verdict);
  env = {
    TURNSTILE_SECRET: "test",
    TURNSTILE_HOSTNAMES: "www.cybersecurityos.net",
    CONTACT_FROM: "contact@example.com",
    CONTACT_TO: "owner@example.com",
    EMAIL: { send: async (m) => (sent.push(m), { messageId: "1" }) },
  };
});
afterEach(() => (globalThis.fetch = realFetch));

const post = (overrides = {}) => {
  const body = new FormData();
  const values = {
    name: "Ada",
    email: "ada@example.com",
    message: "Hi\nthere",
    "cf-turnstile-response": "token",
    ...overrides,
  };
  for (const [k, v] of Object.entries(values)) if (v !== null) body.set(k, v);
  return worker.fetch(new Request(URL_, { method: "POST", body }), env);
};

test("valid message is emailed with reply-to set to the visitor", async () => {
  const res = await post();
  assert.equal(res.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "owner@example.com");
  assert.equal(sent[0].replyTo.email, "ada@example.com");
  assert.match(sent[0].text, /Hi\nthere/);
});

test("rejects a missing token, failed check, wrong action and wrong hostname", async () => {
  assert.equal((await post({ "cf-turnstile-response": null })).status, 403);
  for (const change of [{ success: false }, { action: "login" }, { hostname: "localhost" }]) {
    const saved = verdict;
    verdict = { ...verdict, ...change };
    assert.equal((await post()).status, 403);
    verdict = saved;
  }
  assert.equal(sent.length, 0);
});

test("fails closed when siteverify is down", async () => {
  globalThis.fetch = async () => {
    throw new Error("down");
  };
  assert.equal((await post()).status, 403);
  assert.equal(sent.length, 0);
});

test("validates fields and strips line breaks from headers", async () => {
  assert.equal((await post({ message: " " })).status, 400);
  assert.equal((await post({ email: "nope" })).status, 400);
  assert.equal((await post({ message: "x".repeat(5001) })).status, 400);
  assert.equal((await post({ message: "x".repeat(70_000) })).status, 413);
  await post({ name: "Ada\r\nBcc: a@example.com" });
  assert.equal(sent.length, 1);
  assert.doesNotMatch(sent[0].subject + sent[0].replyTo.name, /[\r\n]/);
});

test("non-POST gets 405 and send failures get 502", async () => {
  assert.equal((await worker.fetch(new Request(URL_), env)).status, 405);
  env.EMAIL.send = async () => {
    throw Object.assign(new Error("x"), { code: "E_TEST" });
  };
  assert.equal((await post()).status, 502);
});
