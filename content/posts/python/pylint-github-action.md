---
date: 2024-09-27T10:58:08-04:00
description: "Set up a Pylint GitHub Action that lints your Python code on every push and pull request: the workflow file, committing it, and reading the results."
images:
  - /posts/python/images/pylint-dalle.webp
featured_image: "/posts/python/images/pylint-dalle.webp"
lastmod: 2026-12-13
Tags: ["python", "github", "code-quality", "pylint", "automation", "security", "system-design"]
categories: ["Security Engineering"]
title: "Pylint Power-Up: Automated Code Quality Checks for GitHub Projects"
seo_title: "Pylint GitHub Action: Automate Python Code Quality Checks"
author: "Michael Tayo"
keywords: "Pylint GitHub Action, pylint github, Pylint GitHub Actions workflow, Python code quality CI/CD, automated Python linting GitHub, pylint.yml workflow, pylint fail-under, pylint output-format github, Pylint pyproject.toml, Bandit Python security"
faq:
  - q: "What is Pylint and what does it check in Python code?"
    a: "Pylint is a static analysis tool for Python. It reports messages in six categories: convention (C), refactor (R), warning (W), error (E), fatal (F), and informational (I). It flags things like missing docstrings, unused imports, redefined built-ins, and undefined variables, and it gives your code a score out of 10."
  - q: "How do you set up a Pylint GitHub Action?"
    a: "Add a .github/workflows/pylint.yml file that runs on push and pull_request, checks out the code with actions/checkout, installs Python with actions/setup-python, installs Pylint, and runs pylint against the files returned by git ls-files '*.py'. Adding --output-format=github turns each finding into an inline annotation on the pull request."
  - q: "When does Pylint fail a GitHub Actions run?"
    a: "Pylint exits with a non-zero code, which fails the step, when your score is below the --fail-under threshold. The default threshold is 10, so any message fails the run. Set --fail-under to a lower score to allow some findings, and use --fail-on to fail on specific categories or messages, such as all errors, even when the score is above the threshold."
  - q: "Why doesn't pylint **/*.py lint all my files in GitHub Actions?"
    a: "GitHub Actions runs commands in bash, where ** only matches one directory level unless globstar is turned on. Files two or more folders deep are skipped, and if nothing matches, the literal string is passed to Pylint. Use pylint $(git ls-files '*.py') or pylint --recursive=y . instead."
  - q: "Is Pylint a security tool?"
    a: "No. Pylint checks code quality, not security. It catches patterns that make bugs more likely, such as swallowed exceptions and undefined variables. For Python security issues like shell=True in subprocess calls or hardcoded passwords, add Bandit to the same workflow."
---

Pylint is a static analysis tool that checks Python code against coding standards and flags likely bugs. Running it in GitHub Actions means every push and pull request gets checked automatically, so nobody has to remember to run it.

This guide sets up a Pylint GitHub Action from scratch, shows how to decide what should fail a build, and fixes a mistake in a lot of Pylint workflows, including the first version of this post.

_Updated December 2026 for Pylint 4.2, actions/checkout v7, and actions/setup-python v7._

- Demo repo: [d0uble3L/pylint-demo on GitHub](https://github.com/d0uble3L/pylint-demo)

## What Pylint Checks

Pylint groups its findings into six categories. Each message ID starts with the category letter:

| Category      | Letter | Example                                   |
| ------------- | ------ | ----------------------------------------- |
| Convention    | C      | `C0116` missing function docstring        |
| Refactor      | R      | `R1705` unnecessary `else` after `return` |
| Warning       | W      | `W0622` redefining a built-in like `sum`  |
| Error         | E      | `E0602` undefined variable                |
| Fatal         | F      | `F0001` file couldn't be processed        |
| Informational | I      | `I0011` locally disabled message          |

It also scores your code out of 10. That score is what decides whether the build passes, which matters more than most setups admit (more on that below).

## Step 1: Add the Workflow File

Create the workflows folder in the root of your repository:

```bash
mkdir -p .github/workflows
```

Then create `.github/workflows/pylint.yml`:

```yml
name: Pylint

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - name: Check out code
        uses: actions/checkout@v7

      - name: Set up Python
        uses: actions/setup-python@v7
        with:
          python-version: "3.13"

      - name: Install Pylint
        run: |
          python -m pip install --upgrade pip
          pip install "pylint==4.2.0"

      - name: Run Pylint
        run: pylint --output-format=github $(git ls-files '*.py')
```

What each part does:

- **`permissions: contents: read`** limits the workflow's token to reading the repo. A linter doesn't need write access, and least privilege on CI tokens is cheap insurance.
- **`python-version: "3.13"`** matters because Pylint 4.x requires Python 3.11 or newer.
- **Pinning `pylint==4.2.0`** keeps a new Pylint release from failing your build overnight with new checks. Bump it on purpose.
- **`--output-format=github`** turns each finding into an inline annotation on the pull request, so reviewers see it on the exact line instead of digging through logs.
- **`$(git ls-files '*.py')`** lints every Python file Git tracks, at any depth. It's the same approach GitHub's own Pylint starter workflow uses.

### The `**/*.py` trap

The original version of this post ran `pylint **/*.py`. It looks right, but GitHub Actions runs `run:` steps in bash, and bash only expands `**` recursively when the `globstar` option is on. It's off by default.

Without it, `**` matches a single folder level. In my test repo, `**/*.py` skipped `src/app/deep.py` entirely. When nothing matches, bash passes the literal string `**/*.py` to Pylint, which then fails on a file that doesn't exist. Use `git ls-files` as shown above, or `pylint --recursive=y .`.

### Hardening for production repos

For a personal project, major-version tags like `@v7` are fine. For anything that matters, pin each action to a full commit SHA. A tag can be moved to point at different code; a SHA can't. Supply chain attacks on CI are a real pattern, not a theory: see [how the keyv worm abused GitHub Actions provenance]({{< relref "/posts/devsecops/keyv-npm-worm-supply-chain-defense.md" >}}).

## Step 2: Decide What Fails the Build

By default, Pylint fails the run if your score is below 10. That means a single missing docstring fails the build. On an existing codebase, that usually ends with someone deleting the workflow.

Two flags give you control:

- **`--fail-under=<score>`** sets the passing score. On my demo file, which scores 5.56, `--fail-under=5` passes.
- **`--fail-on=<categories or IDs>`** fails the run if specific messages appear, even when the score passes. With `--fail-under=5 --fail-on=W`, the same demo file fails because it has a warning.

A setup that works on most real projects: start with `--fail-under` a little below your current score, add `--fail-on=E` so actual errors always block a merge, and raise the threshold as you clean up.

## Step 3: Put the Config in pyproject.toml

Command-line flags get messy. Pylint can generate a full config for you:

```bash
pylint --generate-toml-config >> pyproject.toml
```

Then trim it down to what you actually change. A minimal version:

```toml
[tool.pylint.main]
fail-under = 8.0
fail-on = ["E"]

[tool.pylint."messages control"]
disable = ["missing-module-docstring"]
```

Pylint reads `pyproject.toml` automatically, so the workflow step stays `pylint --output-format=github $(git ls-files '*.py')`, and running `pylint` locally gives developers the same result as CI.

## Step 4: Commit and Push

```bash
git add .github/workflows/pylint.yml pyproject.toml
git commit -m "Add Pylint GitHub Action"
git push origin main
```

From now on, every push to `main` and every pull request runs Pylint. Results show up under the **Actions** tab, and as annotations on the pull request's **Files changed** view.

![Pylint running in GitHub Actions](/posts/python/images/py-lint.jpg)

_Image source: [d0uble3L/pylint-demo](https://github.com/d0uble3L/pylint-demo)_

## Demo: See It Catch Real Issues

Here's a short script with a few intentional problems you can use to test your setup:

```python
# test_script.py

def add_numbers(a, b):
    # Variable name 'sum' is a built-in function, better to avoid
    sum = a + b
    return sum

def greet(name):
    # Missing function docstring (Pylint warning)
    print(f"Hello {name}")

if __name__ == "__main__":
    result = add_numbers(5, 3)
    greet("Michael")
    print(result)  # This will print the sum
```

Running `pylint test_script.py` with Pylint 4.2.0 gives:

```text
************* Module test_script
test_script.py:1:0: C0114: Missing module docstring (missing-module-docstring)
test_script.py:3:0: C0116: Missing function or method docstring (missing-function-docstring)
test_script.py:5:4: W0622: Redefining built-in 'sum' (redefined-builtin)
test_script.py:8:0: C0116: Missing function or method docstring (missing-function-docstring)

-----------------------------------
Your code has been rated at 5.56/10 -- below fail-under threshold (10)
```

Three conventions and one warning. With `--output-format=github`, the same findings become annotations: conventions show as notices and the redefined built-in shows as a warning.

![Pylint findings](/posts/python/images/pylint-fail.jpg)

_Image source: [d0uble3L/pylint-demo](https://github.com/d0uble3L/pylint-demo)_

The fixed version adds docstrings and renames the variable:

```python
"""Demo module for the Pylint GitHub Action."""


def add_numbers(a, b):
    """Return the sum of two numbers."""
    total = a + b
    return total


def greet(name):
    """Print a greeting."""
    print(f"Hello {name}")


if __name__ == "__main__":
    result = add_numbers(5, 3)
    greet("Michael")
    print(result)
```

That scores 10.00/10 and passes.

## Add Bandit for Security Checks

Pylint is a quality tool, not a security scanner. It won't tell you that `subprocess.call(cmd, shell=True)` is a command injection risk. [Bandit](https://github.com/PyCQA/bandit) will. It flags that exact line as high severity (`B602`).

Add it as one more step in the same job:

```yml
- name: Run Bandit
  run: |
    pip install bandit
    bandit -r . -x ./tests
```

Pylint keeps the code readable; Bandit catches the security anti-patterns. Running both on every pull request is a cheap first layer of shift-left security. For the container side of the same pipeline, see [building a secure DevSecOps pipeline with GitHub Actions and Trivy]({{< relref "/posts/devsecops/container-security-pipeline.md" >}}).

## Conclusion

A Pylint GitHub Action takes a few minutes to set up. The parts that make it last are the details: lint every file with `git ls-files`, choose a failure threshold your team will actually keep, put the config in `pyproject.toml` so local and CI results match, and pin your versions.

Thanks for reading,

Michael

If you enjoy the content, then consider [buying me a coffee.](https://store.cybersecurityos.net/coffee)

---

**P.S.** Stay updated on the latest cybersecurity trends and best practices by subscribing to our newsletter or leaving your thoughts in the comments below! [Visit CybersecurityOS](https://linktr.ee/cybersecurityos)
