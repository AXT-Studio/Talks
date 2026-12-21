import type { CompareFn, PriorityQueue } from "../types.ts";

/**
 * 取り出しのたびに配列全体をソートして末尾から要素を取り出す愚直な Priority Queue 実装。
 *
 * @remarks
 * - `push`: `O(1)` (償却)
 * - `pop` / `peek`: `O(N log N)`
 *
 * @template T - 格納する要素の型
 */
export class SortPriorityQueue<T> implements PriorityQueue<T> {
    #elements: T[] = [];
    #reverseCompareFn: CompareFn<T>;

    /**
     * 新しい `SortPriorityQueue` インスタンスを作成する。
     * 末尾が最優先要素になるよう、内部では比較結果を反転して降順ソートする。
     *
     * @param compareFn - 比較関数 (`a` の優先度が高いなら負を返す)
     */
    constructor(compareFn: CompareFn<T>) {
        this.#reverseCompareFn = (a, b) => compareFn(b, a);
    }

    /** 現在の要素数 */
    get size(): number {
        return this.#elements.length;
    }

    /** 要素を末尾に追加する */
    push(value: T): void {
        this.#elements.push(value);
    }

    /** 配列全体をソートし、末尾の最優先要素を取り出して返す */
    pop(): T | undefined {
        if (this.#elements.length === 0) {
            return undefined;
        }
        this.#elements.sort(this.#reverseCompareFn);
        return this.#elements.pop();
    }

    /** 配列全体をソートし、末尾の最優先要素を削除せずに返す */
    peek(): T | undefined {
        if (this.#elements.length === 0) {
            return undefined;
        }
        this.#elements.sort(this.#reverseCompareFn);
        return this.#elements[this.#elements.length - 1];
    }

    /** すべての要素を削除して空にする */
    clear(): void {
        this.#elements.length = 0;
    }
}
