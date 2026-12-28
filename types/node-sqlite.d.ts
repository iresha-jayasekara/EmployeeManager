// Minimal typings for Node's built-in SQLite module (missing from @types/node 20)
declare module 'node:sqlite' {
  type SqlValue = string | number | bigint | null

  export class StatementSync {
    all(...params: SqlValue[]): unknown[]
    get(...params: SqlValue[]): unknown
    run(...params: SqlValue[]): { changes: number | bigint; lastInsertRowid: number | bigint }
  }

  export class DatabaseSync {
    constructor(path: string)
    exec(sql: string): void
    prepare(sql: string): StatementSync
    close(): void
  }
}
