declare module 'node:sqlite' {
  export type SQLInputValue = null | number | bigint | string | Uint8Array;
  export type SQLOutputValue = null | number | bigint | string | Uint8Array;

  export interface RunResult {
    lastInsertRowid: number | bigint;
    changes: number | bigint;
  }

  export class StatementSync {
    all(...namedOrPositionalParams: SQLInputValue[] | [Record<string, SQLInputValue>]): Record<string, SQLOutputValue>[];
    get(...namedOrPositionalParams: SQLInputValue[] | [Record<string, SQLInputValue>]): Record<string, SQLOutputValue> | undefined;
    run(...namedOrPositionalParams: SQLInputValue[] | [Record<string, SQLInputValue>]): RunResult;
  }

  export class DatabaseSync {
    constructor(location: string, options?: { open?: boolean; readOnly?: boolean; enableForeignKeyConstraints?: boolean });
    close(): void;
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
  }
}
