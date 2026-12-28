/** Database catalog: each visible table mapped to its columns and their types. */
export type SqlSchema = Record<
  string,
  Record<string, { data_type: string; is_nullable?: boolean; column_comment?: string }>
>

/**
 * @deprecated Calling the resource directly is deprecated. Use `.query(...)` for buffered results
 * or `.queryStreamRaw(...)` to forward the raw streamed response straight through a backend
 * function. Example: `retoolDb.query('SELECT 1')`.
 *
 * @note $N placeholders must appear in ascending order in the query text ($1 before $2 before $3).
 * The driver maps $N to params[N-1] — out-of-order placeholders silently swap values.
 * @param sql - SQL query string. Use $1, $2 for PostgreSQL/Redshift; ? for MySQL/MariaDB/SQLite.
 * @param params - Parameter values for parameterized queries (prevents SQL injection)
 */
type SQLResourceLegacyCallable = <T = Record<string, unknown>>(sql: string, params?: unknown[]) => Promise<{ data: T[] }>

type SqlResourceCore<Name extends string> = SQLResourceLegacyCallable & {
  readonly __type: Name
  /**
   * Execute a SQL query against this database and buffer the full result.
   *
   * @example
   * const users = await retoolDb.query('SELECT * FROM users WHERE active = $1', [true])
   * console.log(users.data) // [{id: 1, name: 'Alice'}, ...]
   *
   * @example
   * // With type parameter for typed results:
   * const users = await retoolDb.query<{ id: number; name: string; email: string }>(
   *   'SELECT id, name, email FROM users WHERE active = $1', [true]
   * )
   * console.log(users.data[0].name) // typed as string
   *
   * @note $N placeholders must appear in ascending order in the query text ($1 before $2 before $3).
   * The driver maps $N to params[N-1] — out-of-order placeholders silently swap values.
   * @param sql - SQL query string. Use $1, $2 for PostgreSQL/Redshift; ? for MySQL/MariaDB/SQLite.
   * @param params - Parameter values for parameterized queries (prevents SQL injection)
   */
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<{ data: T[] }>
  /**
   * Faster alternative to `.query(...)` when the backend function's only job is to
   * return the SQL result to the caller. Return the result directly from the backend
   * function — that is the only valid use. Do not iterate, await, or transform it;
   * use `.query(...)` if the function needs to inspect, transform, or aggregate rows.
   *
   * @example
   * export default async function getUsers() {
   *   return retoolDb.queryStreamRaw('SELECT id, name FROM users WHERE active = $1', [true])
   * }
   */
  queryStreamRaw(sql: string, params?: unknown[]): Promise<AsyncIterable<Uint8Array>>
}

export type SqlStructuredFilterOperation = '=' | '!=' | '>' | '<' | 'IS' | 'IS NOT' | 'IN' | 'NOT IN'

/** A single WHERE condition for structured UPDATE_BY / DELETE_BY / UPDATE_OR_INSERT_BY queries. */
export type SqlStructuredFilter = {
  /** Column to filter on. */
  key: string
  operation: SqlStructuredFilterOperation
  /** Compared value. Sent as a bound parameter, so it is safe from SQL injection. */
  value: unknown
}

/**
 * Raw SQL is disabled on these resources, so they expose a method per write action instead of
 * raw `.query(sql)`. `changeset`/`filterBy` values and `records` cells are sent as
 * bound parameters (injection-safe); table names, column names, and the primary key are
 * identifiers, so never build them from untrusted input.
 */
type SqlStructuredCore<Name extends string> = {
  readonly __type: Name
  /**
   * Insert a row. `changeset` maps column names to values.
   *
   * @example
   * await retoolDb.insert({ tableName: 'users', changeset: { name: 'Alice', active: true } })
   */
  insert<T = Record<string, unknown>>(args: {
    tableName: string
    changeset: Record<string, unknown>
  }): Promise<{ data: T[] }>
  /**
   * Update rows matching `filterBy`. Errors if the filter matches more than one row unless
   * `enableBulkUpdates` is set.
   *
   * @example
   * await retoolDb.updateBy({
   *   tableName: 'users',
   *   filterBy: [{ key: 'id', operation: '=', value: 42 }],
   *   changeset: { name: 'Bob' },
   * })
   */
  updateBy<T = Record<string, unknown>>(args: {
    tableName: string
    filterBy: SqlStructuredFilter[]
    changeset: Record<string, unknown>
    /** Allow the update to affect more than one row. */
    enableBulkUpdates?: boolean
    /** Treat a zero-row update as success instead of throwing. */
    doNotThrowOnNoOp?: boolean
  }): Promise<{ data: T[] }>
  /**
   * Delete rows matching `filterBy`. Errors if the filter matches more than one row unless
   * `enableBulkUpdates` is set.
   *
   * @example
   * await retoolDb.deleteBy({ tableName: 'users', filterBy: [{ key: 'id', operation: '=', value: 42 }] })
   */
  deleteBy<T = Record<string, unknown>>(args: {
    tableName: string
    filterBy: SqlStructuredFilter[]
    enableBulkUpdates?: boolean
    doNotThrowOnNoOp?: boolean
  }): Promise<{ data: T[] }>
  /**
   * Update rows matching `filterBy`, or insert a new row if none match.
   *
   * @example
   * await retoolDb.updateOrInsertBy({
   *   tableName: 'users',
   *   filterBy: [{ key: 'email', operation: '=', value: 'a@b.com' }],
   *   changeset: { name: 'Alice' },
   * })
   */
  updateOrInsertBy<T = Record<string, unknown>>(args: {
    tableName: string
    filterBy: SqlStructuredFilter[]
    changeset: Record<string, unknown>
    enableBulkUpdates?: boolean
  }): Promise<{ data: T[] }>
  /**
   * Insert many rows at once. Each record maps column names to values.
   *
   * @example
   * await retoolDb.bulkInsert({ tableName: 'users', records: [{ name: 'Alice' }, { name: 'Bob' }] })
   */
  bulkInsert<T = Record<string, unknown>>(args: {
    tableName: string
    records: Array<Record<string, unknown>>
  }): Promise<{ data: T[] }>
  /**
   * Update many rows by primary key. Each record must include the `primaryKey` column.
   *
   * @example
   * await retoolDb.bulkUpdateByKey({ tableName: 'users', primaryKey: 'id', records: [{ id: 1, name: 'Alice' }] })
   */
  bulkUpdateByKey<T = Record<string, unknown>>(args: {
    tableName: string
    primaryKey: string
    records: Array<Record<string, unknown>>
  }): Promise<{ data: T[] }>
  /**
   * Upsert many rows by primary key — update where the key matches, insert otherwise.
   *
   * @example
   * await retoolDb.bulkUpsertByKey({ tableName: 'users', primaryKey: 'id', records: [{ id: 1, name: 'Alice' }] })
   */
  bulkUpsertByKey<T = Record<string, unknown>>(args: {
    tableName: string
    primaryKey: string
    records: Array<Record<string, unknown>>
  }): Promise<{ data: T[] }>
}

/**
 * Four SQL resource types: raw or structured queries, with or without data access policies.
 * Raw and structured differ in members; within each style, the policy-on and policy-off types
 * share the same API and differ only in documentation. A resource that switches policy state
 * gets a different type name and the same members.
 */

/** Query it with raw SQL. No data access policies apply to it. */
export type SQLResourceFn<Name extends string> = SqlResourceCore<Name> & {
  /**
   * Return this database's catalog: every visible table mapped to its columns and types.
   * Use this first when discovering tables and columns. It uses Retool's schema endpoint
   * instead of issuing your own catalog SQL query, so it is the supported path for
   * resources where catalog queries are blocked.
   *
   * @example
   * const { data } = await retoolDb.getSchema()
   * Object.keys(data) // table names
   * data.users.id.data_type // e.g. 'integer'
   */
  getSchema(): Promise<{ data: SqlSchema }>
  /**
   * @deprecated No data access policies apply to this resource, so this returns the same catalog
   * as `getSchema()` with no access annotations. Call `getSchema()` instead.
   */
  getGrantedSchema(): Promise<SqlGrantedSchema>
  /**
   * @deprecated No data access policies apply to this resource, so this returns the same catalog
   * as `getSchema()`, and it additionally requires edit access. Call `getSchema()` instead.
   */
  getFullSchema(): Promise<{ data: SqlSchema }>
}

/** Query it with raw SQL. Data access policies apply to it, so what you may read and write is narrower than the catalog. */
export type SqlPolicyEnforcedResource<Name extends string> = SqlResourceCore<Name> & {
  /**
   * @deprecated Returns the same tables as `getGrantedSchema()` but without the access level you
   * hold on each column. Call `getGrantedSchema()` instead.
   */
  getSchema(): Promise<{ data: SqlSchema }>
  /**
   * Return this database's catalog restricted to what your data access policies grant you right
   * now: each table you can touch, mapped to its columns with an access level ('r' | 'w' | 'rw'),
   * plus row-filter narrowing per action. Returns `{ unrestricted: true, tables: <full catalog> }`
   * instead when no policy narrows your access — check `unrestricted` before reading per-column
   * access.
   *
   * A write-only column can be written but never read back, so never select it.
   * `UPDATE`/`DELETE` also read the rows they touch: every column in your `WHERE` needs read
   * access too. A row you write into a row-filtered table may still fail to read back afterward —
   * that's expected, not a sign the write failed.
   *
   * Write SQL using only the columns and values your grants allow — the policy parser
   * rejects queries it can't classify against your access.
   *
   * @example
   * const { unrestricted, tables } = await retoolDb.getGrantedSchema()
   * if (!unrestricted) tables.users?.id?.access // e.g. 'r'
   */
  getGrantedSchema(): Promise<SqlGrantedSchema>
  /**
   * Return the whole catalog, including tables and columns your data access policies deny.
   * Requires edit access to this resource. Use it to tell the user a table exists but their
   * policy denies it, instead of reporting "no such table" — not to read or write data outside
   * your grants.
   *
   * @example
   * const { data } = await retoolDb.getFullSchema()
   */
  getFullSchema(): Promise<{ data: SqlSchema }>
}

/** Raw SQL is disabled — write through the per-action methods. No data access policies apply to it. */
export type SqlStructuredResourceFn<Name extends string> = SqlStructuredCore<Name> & {
  /**
   * Return this database's catalog: every visible table mapped to its columns and types.
   * Raw SQL is disabled for this resource, so use this to discover tables and columns
   * before building a structured write.
   *
   * @example
   * const { data } = await retoolDb.getSchema()
   * Object.keys(data) // table names
   * data.users.id.data_type // e.g. 'integer'
   */
  getSchema(): Promise<{ data: SqlSchema }>
  /**
   * @deprecated No data access policies apply to this resource, so this returns the same catalog
   * as `getSchema()` with no access annotations. Call `getSchema()` instead.
   */
  getGrantedSchema(): Promise<SqlGrantedSchema>
  /**
   * @deprecated No data access policies apply to this resource, so this returns the same catalog
   * as `getSchema()`, and it additionally requires edit access. Call `getSchema()` instead.
   */
  getFullSchema(): Promise<{ data: SqlSchema }>
}

/** Raw SQL is disabled — write through the per-action methods. Data access policies apply to it, so what you may read and write is narrower than the catalog. */
export type SqlStructuredPolicyEnforcedResource<Name extends string> = SqlStructuredCore<Name> & {
  /**
   * @deprecated Returns the same tables as `getGrantedSchema()` but without the access level you
   * hold on each column. Call `getGrantedSchema()` instead.
   */
  getSchema(): Promise<{ data: SqlSchema }>
  /**
   * Return this database's catalog restricted to what your data access policies grant you right
   * now: each table you can touch, mapped to its columns with an access level ('r' | 'w' | 'rw'),
   * plus row-filter narrowing per action. Returns `{ unrestricted: true, tables: <full catalog> }`
   * instead when no policy narrows your access — check `unrestricted` before reading per-column
   * access.
   *
   * A write-only column can be written but never read back, so never select it.
   * `updateBy`/`deleteBy` also read the rows they touch: every column you filter on needs read
   * access too. A row you write into a row-filtered table may still fail to read back afterward —
   * that's expected, not a sign the write failed.
   *
   * @example
   * const { unrestricted, tables } = await retoolDb.getGrantedSchema()
   * if (!unrestricted) tables.users?.id?.access // e.g. 'r'
   */
  getGrantedSchema(): Promise<SqlGrantedSchema>
  /**
   * Return the whole catalog, including tables and columns your data access policies deny.
   * Requires edit access to this resource. Use it to tell the user a table exists but their
   * policy denies it, instead of reporting "no such table" — not to read or write data outside
   * your grants.
   *
   * @example
   * const { data } = await retoolDb.getFullSchema()
   */
  getFullSchema(): Promise<{ data: SqlSchema }>
}

/** What the current user may do on a column right now: read, write, both, or nothing. */
export type SqlGrantAccess = 'r' | 'w' | 'rw' | 'none'

/** A column's catalog fields plus its grant. Catalog fields are omitted for the `'*'` whole-row entry. */
export type SqlGrantedColumn = Partial<SqlSchema[string][string]> & {
  /** Omitted when the table's `'*'` entry already covers this column. */
  access?: SqlGrantAccess
  /** Actions whose rows an effective row filter on this column narrows. */
  row_filter?: SqlGrantAccess
}

/** One table's columns, keyed by name, plus an optional `'*'` whole-row grant. */
export type SqlGrantedTable = Record<string, SqlGrantedColumn>

/**
 * What you can currently read and write on this resource. `tables` holds only tables you have
 * at least one grant on; an empty object means no access to anything on this resource.
 *
 * `unrestricted` is present only when true — no policy narrows your access, whether because none
 * apply or because a policy grants you unrestricted access — and then `tables` is the plain
 * catalog with no access annotations.
 */
export type SqlGrantedSchema = {
  unrestricted?: true
  tables: Record<string, SqlGrantedTable>
}
