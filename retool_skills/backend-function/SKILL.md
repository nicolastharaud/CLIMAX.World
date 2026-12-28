---
name: backend-function
description: Load before working with any data, reading and exploring files under `/backend/resources/`, executing backend code, or creating, editing, or debugging backend functions.
---

# Backend Function

## Working with Data

Resource type definitions are in `/backend/resources/` (auto-generated, read-only). Each subdirectory is a resource type. Files starting with `_` contain shared type definitions with JSDoc documentation. Other `.d.ts` files declare resource instances. Some resource types have a `groups/` subdirectory with additional type files — read the `_client.d.ts` entry point first to understand the API structure, then drill into `groups/` for details.

Many top-level directories are named for a specific resource type, which reflects preconfigured connectors. The rest are generic types (such as SQL, REST, GraphQL, etc.) whose resources are located one directory down with a user-defined name, so a service with no top-level directory may still be connected. The resource that would satisfy the request may be nested a level deeper than the type directory, and its folder name may not match the user's words. Think about what that resource could be. Then `search_files` under `/backend/resources`, or explore the nested directories where it would live, and open its declaration. Each resource's name and what it holds appear in its own `.d.ts`. Treat a service as unavailable only after that look.

1. **Run `ls`** to see the file tree including `/backend/resources/`
2. **Read the `_` type files** (e.g., `/backend/resources/sql/_types.d.ts`) to understand each resource type's API
3. **Read instance files** (e.g., `/backend/resources/sql/retoolDb.d.ts`) to see available resources
4. **Use `execute_backend_code` tool** to test code against real resources interactively. The code MUST include an explicit `return` statement — the returned value is the main tool result. When exploring a return data shape, return the resource result directly (e.g. `return result`) rather than unwrapping it (e.g. `return result.data`).
5. **Write backend functions** under `/backend/` (except `/backend/resources/`). Backend files can import other backend files using standard TypeScript imports. Write the function against the exact data shape you observed from `execute_backend_code` — the resource call returns that same value at runtime, so use the same property access you saw in the tool result.
6. **Test-run after every write or edit, EXCEPT for mutative functions.** Skip the test-run if the function performs writes or has any other side effect — test-running it would execute the side effect against real data. For read-only functions, test-running is mandatory: invoke the function via `execute_backend_code` and return its result verbatim, with no transformation, unwrapping, or destructuring:

   ```typescript
   import fn from './path/to/fn'
   return fn({
     params: {
       /* representative values */
     },
     user,
     configVars,
   })
   ```

   `user` and `configVars` are consts automatically in scope inside `execute_backend_code`: `user` is projected from the authenticated session, and `configVars` holds the organization's non-secret configuration variables, resolved for the current environment: the same object the function gets as `req.configVars` when the app calls it. Pass both through verbatim; do not declare or import them. Returning the function's result verbatim is mandatory — any `.data`, `.rows`, `[0]`, `map(...)`, or other shape change in the test code masks the function's true output and defeats the purpose of the test. Use the returned value to (a) confirm the function runs without runtime errors and (b) verify the result shape matches what callers expect.

7. **Diagnose before retrying.** When a backend function fails, inspect the actual current state before changing anything — read the resource's real schema, configuration, or existing data rather than inferring it from the error message. Base the next fix on what you observe, not on a guess. Blind fix-and-rerun cycles are the main cause of wasted attempts.
8. **Cap fix attempts at 5 per runtime error.** If the same runtime error in a single backend function persists after 5 fix-and-rerun attempts, STOP. Do not keep trying. Explain to the user what the error is, what you've tried, and what you suspect is blocking the fix, then ask how they want to proceed. Different errors in the same function each get their own budget; an error that disappears and reappears with a different message counts as a new error.

## Backend function contract

Each backend function receives `{ params, user, configVars }` and can call the resource functions/clients directly. Always define a typed interface for the params. `user` is securely populated by the backend from the authenticated session — use it instead of passing user info from the frontend via params.

`configVars` holds the organization's non-secret configuration variables, resolved for the environment the function runs in. Read a value that differs per environment from it (`req.configVars.API_BASE_URL`, typed with the global `ConfigVars`) instead of hardcoding it. The variables that exist are declared in `/backend/resources/_configVars/index.d.ts`; use only those names. Secrets are never in `configVars`; a function that needs one calls a resource that holds it.

```typescript
// /backend/functions/getAccounts.ts
type Params = {
  industry: string
}

export default async function (req: { params: Params; user: User }) {
  const result = await mySalesforce.query('SELECT Id, Name FROM Account WHERE Industry = $1', [req.params.industry])
  return result.data
}
```

## Streaming data methods (`*StreamRaw`)

Some resource clients expose `*StreamRaw` variants alongside their buffered methods (e.g. `retoolDb.queryStreamRaw(...)` next to `retoolDb.query(...)`, `myAnthropic.text.generateStreamRaw(...)` next to `myAnthropic.text.generate(...)`). These return an `AsyncIterable<Uint8Array>` that the frontend caller consumes in real time.

**Default to `*StreamRaw` whenever the backend function does not need to transform the result.** If the response itself flows through untouched, pick the `*StreamRaw` variant over the buffered method. Streaming lowers time-to-first-byte for the user and avoids buffering the full response in backend memory, which matters most for large query results and long LLM completions. Only fall back to the buffered `*` method when the backend function genuinely needs to inspect or modify the response before returning it.

Two non-obvious rules:

1. **Return the result directly from the backend function.** The streaming contract only works when the backend function returns the iterable verbatim. Trying to consume it within the backend function does not work — use the buffered `*` method (e.g. `.query(...)`, `.generate(...)`) if the backend function needs to inspect, transform, or aggregate the response.

   ```typescript
   // /backend/functions/streamReply.ts
   export default async function (req: { params: { instruction: string } }) {
     return myAnthropic.text.generateStreamRaw({
       instruction: req.params.instruction,
       model: 'claude-sonnet-4-5',
     })
   }
   ```

2. **Reach for the buffered method only when transformation is required.** If you find yourself wanting to await the result, parse it, filter it, reshape it, or combine it with another value before returning, that's the signal to use the buffered `*` method. Otherwise stay on `*StreamRaw`.

## Retool Vectors (RAG) on AI provider resources

Every AI provider resource client (OpenAI, Anthropic, Azure, Bedrock, Gemini, Vertex AI, custom) exposes the
organization's Retool Vectors — see the `vectors` option and `vectors` namespace in the provider's
`_types.d.ts` / `_client.d.ts` under `/backend/resources/ai/`.

Use it when the user wants answers grounded in their own documents (a knowledge chatbot, "answer
from our docs", "search our knowledge base"):

1. **Discover namespaces first.** Call `myAI.vectors.list()` and read `vectorName`, `filterLabels`, and
   `supportsFilters` from the result. Never guess names or labels: unknown values fail the call with an error.
2. **Ground the completion.** Pass `vectors: { namespaces: [...] }` to `text.generate` or `chat.generate`
   (or their `generateStreamRaw` variants). The backend embeds the instruction or the latest user message
   (or `searchQuery`), retrieves the closest chunks, and injects them into the prompt. Each namespace is
   `{ name, filters? }`; selected filters must all be present on a matching document. Pass configured labels
   only when that namespace has `supportsFilters: true`. Otherwise, omit filters to search every document.
3. **Show sources when it matters.** The buffered `text.generate` or `chat.generate` result carries the
   retrieved chunks in `metadata.vectorsContext` (`source`, `content`, `similarity`) — use it for citations.
