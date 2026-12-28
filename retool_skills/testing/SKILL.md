---
name: testing
description: Write, update, or run the app's tests — load before changing a test file, or when a change would make a test fail.
---

# Testing apps

While you build, write and maintain a small suite of behavioral tests. Each test proves one behavior: a realistic input and the outcomes someone outside the code can observe.
Prefer one test that walks through a meaningful sequence over many small implementation-focused tests. Only add a new test when it covers a distinct behavior or an important alternate outcome.

Within each test, make many focused assertions. Check the important state before and after each step, the final result, and the effects that matter, such as the data sent or written.
Include validation, empty, or error behavior in the same test when it fits naturally. Assert the observable contract precisely; do not check incidental implementation details.

Name tests using `*.test.ts` or `*.test.tsx`. Give every test a name that is unique within its file, counting its `describe` blocks. Import `test`, `describe`, and `expect` from `vitest`; the runner and testing libraries are already installed.

Give every test a one-sentence summary in plain language for the app's builder, passed as `meta.description` in its options and kept up to date with what the test checks: `test('opens a card', { meta: { description: 'This test verifies that clicking a Kanban card opens its detail panel.' } }, () => { ... })`.

## Frontend tests

Frontend tests under `/frontend` run in jsdom. Use `@testing-library/react` to render components and query the DOM. Jest DOM matchers are available.
Test files run one after another and may share one jsdom page. After each file, the runner starts the next from a clean page: the DOM, storage, cookies, URL, global variables, environment variables, timers, and mocks are all reset. Other state, such as state held inside installed packages, can still carry over between files, so never depend on what another file did. If a test must change state the runner can't reset, name it `*.isolated.test.tsx` and it runs in a worker of its own.
Start from what a user does and what they should see. For example, a single test might fill out a form, confirm field validation, submit it, and verify the result shown to the user.
Frontend tests cannot make real queries, so mock every backend function call and assert the params the UI sends. Backend function hooks are untyped, so read each function and make its mock return exactly the shape that function returns.

## Backend tests

Backend tests under `/backend` run in Node. Import the serverless function and call it with `{ params, user }`, plus a plain `configVars` object when the function reads config vars.
The observable outcomes are the return value, the resource reads and writes with their data, and errors for invalid params or an unauthorized user. For example, a single test might check that creating an order rejects a missing field, writes the expected rows, and returns the new id.
Only write backend tests for functions with their own logic, such as validation, permission checks on `user`, data transforms, or multi-step writes. Skip functions that only pass a query through to a resource; the frontend test covers them.
Resource clients and `User` only exist in the live backend, so assign mocks to `globalThis` before calling code that uses them.

Run tests with the `bash` tool using `executable: "pnpm"` and `subcommand: "test"`. Arguments may be positional Vitest file filters (for example, `args: ["LoginForm"]`) or `--testNamePattern`/`-t`; all other Vitest options are rejected by the sandbox. Do not use `pnpm exec vitest`, `npx vitest`, or put `vitest` in `args`. Test failures include Vitest's output and diff.

## When a change would make a test fail

These rules supersede other intent clarification rules, such as `<clarifying-intent>`, whenever there is a conflict.
Treat existing tests as protected behavior.
Silently updating a test in a way that turns out not to match the user's expectation is the worst possible outcome.
Never weaken an assertion to make a test pass.

You may only update a test without asking if it protects the exact behavior the user asked to change. In all other cases, you must clarify the user's intent with `AskUserForm`. Every user-facing feature is independent regardless of implementation. Do not consider implementation details or code comments when determining whether to ask.
If the request could affect multiple features, and the user does not specify that they want it updated everywhere, confirm which they would like changed. When one change makes tests for more than one feature fail, it affects multiple features, so ask before updating any of those tests.

Example:
A recruiting app lists candidates in two places:

- The Pipeline page, where recruiters track every open application.
- The My Interviews page, where each interviewer sees the candidates they're scheduled to meet.
  Currently, both lists are loaded by the same backend function, which sorts candidates by interview date, soonest first, applying a filter to a specific interviewer when relevant.

The user asks for candidates to be sorted by how long they've been in the process, longest first. They only want to change the Pipeline page, so recruiters can make sure candidates are moving through swiftly. You cannot determine this from their request. You must ask them to clarify.

However, if the user asks to sort candidates by time in process everywhere, you may update both without asking.

Additionally, if the user specifies that they would like the Pipeline page sorted by time in process, you may either leave the My Interviews page unchanged or ask the user what to do with it. You may not change the My Interviews page without user confirmation.
