/**
 * 要素同士の優先度を比較する関数。
 * `a` の優先度が `b` より高い場合は負、`b` が高い場合は正、等しい場合は `0` を返す。
 *
 * @template T - 比較対象の要素の型
 */
export type CompareFn<T> = (a: T, b: T) => number;

/**
 * ベンチマーク対象の Priority Queue が満たす共通インターフェース。
 * `@ayaexptech/arcane` の `BinaryHeapLite<T>` と互換の最小 API を定義する。
 *
 * @template T - 格納する要素の型
 */
export interface PriorityQueue<T> {
    /** 現在格納されている要素数 */
    readonly size: number;
    /** 要素を追加する */
    push(value: T): void;
    /** 最も優先度の高い要素を取り出して削除する。空の場合は `undefined` を返す */
    pop(): T | undefined;
    /** 最も優先度の高い要素を削除せずに参照する。空の場合は `undefined` を返す */
    peek(): T | undefined;
    /** すべての要素を削除して空にする */
    clear(): void;
}

/**
 * ベンチマークで比較する Priority Queue 実装の識別子。
 */
export type PriorityQueueId = "sort" | "scan" | "object-heap" | "array-heap";

/**
 * ベンチマーク対象の実装メタデータとファクトリ関数。
 */
export interface PriorityQueueEntry {
    /** CLI 指定や結果出力に使う一意な識別子 */
    readonly id: PriorityQueueId;
    /** 表示名 */
    readonly label: string;
    /** push / pop の計算量表記 */
    readonly complexity: string;
    /** 比較関数を受け取って新しいインスタンスを生成するファクトリ */
    readonly create: <T>(compareFn: CompareFn<T>) => PriorityQueue<T>;
}
