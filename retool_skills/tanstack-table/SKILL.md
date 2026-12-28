---
name: tanstack-table
description: Use this skill before building or modifying any sortable, filterable, paginated, selectable, or data table/grid (including orders tables); use TanStack Table with shadcn Table components.
---

# TanStack Table

TanStack Table is a headless table logic library — use it for sorting, filtering, and pagination, then render with shadcn Table components.

Available features: sorting, filtering, pagination, row selection, column visibility, column resizing, and grouping.

Best practices:

- Give `data`, `columns`, and every value in `state` a stable reference. TanStack compares them by reference, so a new `data` array or `state` value on every render (`data ?? []`, `.filter(...)`, an inline `columnFilters: [...]`) resets the table and re-renders forever. The preview freezes without an error
- Build these with useMemo or useState, never inline in the `useReactTable` call. Put fallbacks and filters inside the useMemo: `const rows = useMemo(() => (data ?? []).filter(...), [data, statusFilter])` and `const columnFilters = useMemo(() => (statusFilter === 'all' ? [] : [{ id: 'status', value: statusFilter }]), [statusFilter])`
- Use flexRender for all header and cell content
- Always render into shadcn Table components (Table, TableHeader, TableBody, TableRow, TableHead, TableCell), not raw `<table>` elements
- Use SortingState with useState for controlled sorting
