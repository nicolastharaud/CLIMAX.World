---
name: data-hooks
description: Consume backend function data in React components with generated hooks, including loading, errors, access denials, refreshes, and streamed results.
---

# Data Hooks

React components consume backend data via auto-generated hooks in `/frontend/hooks/backend/<dirname>.ts`, where `<dirname>` is the backend directory holding the entry point and each hook is named for its file: `/backend/todos/getTodos.ts` generates `useGetTodos` in `/frontend/hooks/backend/todos.ts`.

**A hook does not fetch on its own.** `data` stays `null` until something calls `trigger()`, so a component that should show data when it opens must call `trigger()` from a mount `useEffect`. Wiring `trigger` only to a button leaves the page stuck on its empty state.

```tsx
import { useGetTodos } from '../hooks/backend/todos'

function TodoList() {
  const { data, loading, error, dataAccessErrors, trigger } = useGetTodos()

  useEffect(() => {
    trigger({ completed: false })
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <>
      {dataAccessErrors.length > 0 ? (
        <div>Access restricted: {dataAccessErrors.map((e) => e.message).join('; ')}</div>
      ) : null}
      <ul>
        {data?.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}
```

Hook API:

- Args:
  - `cachePolicy`: `'stale-while-revalidate'` stores each result for 5 minutes. A later `trigger` with the same params returns the stored result immediately and fetches a fresh one in the background. Use it for every UI blocking read. A read that fills the page when it opens is one example.
- Each hook returns `{ data, loading, error, dataAccessErrors, trigger }`
  - `data`: The value returned by the backend function (initially undefined)
  - `loading`: Boolean indicating if the function is currently executing
  - `error`: Error message string if the function failed (or null)
  - `dataAccessErrors`: Array of data-access policy denials hit during the call (empty if none). Present even when the function caught the error and returned fallback data. Render `error` when set; render `dataAccessErrors` only when `error` is absent, so an uncaught denial — which sets both — is not shown twice. When rendering `dataAccessErrors`, preserve the policy denial's message so builders and users can see which grant blocked the request.
  - `trigger(params?, options?)`: Executes the backend function with optional parameters and returns the result. Pass `{ skipCache: true }` as the second argument to bypass the cache and fetch fresh data.

Hooks are generated automatically when you create entry point files under `/backend/`.

## Streaming data methods (`*StreamRaw`)

**A `*StreamRaw` result reaches the consumer wrapped one level deeper than a buffered one.** For a streamed SQL result the hook's `data` — and the `.result` its `trigger()` handle resolves to — is `{ data: <rows> }`, where the buffered `*` method gives `<rows>` directly. So read `data.data` in a component consuming a backend function that returns a SQL `*StreamRaw`. Other resource categories wrap differently or not at all, so confirm those with `execute_backend_code` rather than assuming this shape.

Getting this wrong fails silently: rendering `data` as the rows finds an object instead of a list, so the page shows its empty state with nothing in the console to say why.

Two non-obvious rules:

1. **Confirm the streamed event shape with `execute_backend_code` before writing the consumer.** The shape of records on the wire can differ from the buffered method's return type. Call the `*StreamRaw` method from `execute_backend_code` — the tool returns the parsed result, so the actual event shape is visible directly in the tool output. Build the frontend consumer against that, not an assumed shape.
2. **Use the hook handle's `.stream` field for progressive rendering, when the resource supports it.** The auto-generated `use<FunctionName>` hook for a backend function that returns a `*StreamRaw` result exposes a `.stream` `AsyncIterable` alongside the usual `.result` Promise. Not every `*StreamRaw` method yields progressively — some are byte-passthrough helpers where `.stream` only completes once the full body arrives. The exploratory `execute_backend_code` call from rule 1 is the authoritative way to find out which behavior you're getting.

For authoring or testing the backend function itself, also read `/retool_skills/backend-function/SKILL.md`.
