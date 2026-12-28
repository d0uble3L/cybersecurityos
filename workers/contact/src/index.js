// cybersecurityos-contact
// Handles POST https://www.cybersecurityos.net/api/contact from the contact form:
// checks the Turnstile token, then emails the message to the site owner.
//
// Bindings: EMAIL (send_email)
// Secrets:  TURNSTILE_SECRET, CONTACT_TO (a verified Email Routing address)
// Vars:     TURNSTILE_HOSTNAMES, CONTACT_FROM

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const ACTION = "contact"; // must match the widget's action in form-contact.html
const MAX_BODY_BYTES = 64 * 1024;
const LIMITS = { name: 100, email: 254, message: 5000 };
const EMAIL_RE = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[^\s@<>"',;:]+$/;

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return reply(405, { error: "Use POST." }, { Allow: "POST" });
    }

    let form;
    try {
      form = await readForm(request);
    } catch (err) {
      if (err instanceof RangeError) return reply(413, { error: "That message is too long." });
      return reply(400, { error: "The form could not be read." });
    }

    const { fields, error } = validate(form);
    if (error) return reply(400, { error });

    const token = form.get("cf-turnstile-response");
    if (!(await verifyTurnstile(token, request, env))) {
      return reply(403, { error: "The spam check didn't pass. Please try again." });
    }

    try {
      await env.EMAIL.send({
        from: { email: env.CONTACT_FROM, name: "CybersecurityOS contact form" },
        to: env.CONTACT_TO,
        replyTo: { email: fields.email, name: fields.name },
        subject: `Contact form: ${fields.name}`,
        text: `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}\n`,
      });
    } catch (err) {
      // No personal data in logs: only the error code and message.
      console.error("contact email failed", err?.code, err?.message);
      return reply(502, { error: "Your message could not be sent." });
    }

    return reply(200, { ok: true });
  },
};

// Reads the body with a hard size cap, whether or not Content-Length is sent.
async function readForm(request) {
  if (!request.body) throw new TypeError("empty body");
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) throw new RangeError("body too large");
    chunks.push(chunk);
  }
  const headers = { "content-type": request.headers.get("content-type") || "" };
  return new Response(new Blob(chunks), { headers }).formData();
}

function validate(form) {
  const text = (key) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  // name and email end up in mail headers, so control characters are removed.
  const oneLine = (value) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

  const fields = {
    name: oneLine(text("name")),
    email: oneLine(text("email")),
    message: text("message").replace(/\r\n?/g, "\n"),
  };
  for (const key of Object.keys(LIMITS)) {
    if (!fields[key]) return { error: `Please fill in your ${key}.` };
    if (fields[key].length > LIMITS[key]) {
      return { error: `Please keep your ${key} under ${LIMITS[key]} characters.` };
    }
  }
  if (!EMAIL_RE.test(fields.email)) return { error: "Please enter a valid email address." };
  return { fields };
}

// Fails closed: any network error or unexpected answer counts as a failed check.
async function verifyTurnstile(token, request, env) {
  const hostnames = new Set(
    (env.TURNSTILE_HOSTNAMES ?? "")
      .split(",")
      .map((h) => h.trim())
      .filter(Boolean),
  );
  if (typeof token !== "string" || !token || token.length > 2048 || hostnames.size === 0) {
    return false;
  }
  try {
    const res = await fetch(SITEVERIFY, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET,
        response: token,
        remoteip: request.headers.get("cf-connecting-ip") ?? "",
      }),
    });
    if (!res.ok) throw new Error(`siteverify ${res.status}`);
    const result = await res.json();
    const passed =
      result.success === true && result.action === ACTION && hostnames.has(result.hostname);
    if (!passed) {
      console.warn("turnstile rejected", result["error-codes"], result.action, result.hostname);
    }
    return passed;
  } catch (err) {
    console.error("turnstile check failed", err?.message);
    return false;
  }
}

function reply(status, body, headers = {}) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers },
  });
}
