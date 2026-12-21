import type { CompareFn, PriorityQueue } from "../types.ts";

/**
 * 取り出しのたびに配列全体を線形走査し、`splice` で最優先要素を削除する愚直な Priority Queue 実装。
 *
 * @remarks
 * - `push`: `O(1)` (償却)
 * - `pop` / `peek`: `O(N)`
 *
 * @template T - 格納する要素の型
 */
export class ScanPriorityQueue<T> implements PriorityQueue<T> {
    #elements: T[] = [];
    #compareFn: CompareFn<T>;

    /**
     * 新しい `ScanPriorityQueue` インスタンスを作成する。
     *
     * @param compareFn - 比較関数 (`a` の優先度が高いなら負を返す)
     */
    constructor(compareFn: CompareFn<T>) {
        this.#compareFn = compareFn;
    }

    /** 現在の要素数 */
    get size(): number {
        return this.#elements.length;
    }

    /** 要素を末尾に追加する */
    push(value: T): void {
        this.#elements.push(value);
    }

    /** 先頭から走査して最優先要素を見つけ、`splice` で取り出して返す */
    pop(): T | undefined {
        const bestIndex = this.#findBestIndex();
        if (bestIndex === -1) {
            return undefined;
        }
        return this.#elements.splice(bestIndex, 1)[0];
    }

    /** 先頭から走査して最優先要素を削除せずに返す */
    peek(): T | undefined {
        const bestIndex = this.#findBestIndex();
        if (bestIndex === -1) {
            return undefined;
        }
        return this.#elements[bestIndex];
    }

    /** すべての要素を削除して空にする */
    clear(): void {
        this.#elements.length = 0;
    }

    /** 最優先要素のインデックスを返す。空の場合は `-1` */
    #findBestIndex(): number {
        const length = this.#elements.length;
        if (length === 0) {
            return -1;
        }
        let bestIndex = 0;
        for (let i = 1; i < length; i++) {
            if (this.#compareFn(this.#elements[i], this.#elements[bestIndex]) < 0) {
                bestIndex = i;
            }
        }
        return bestIndex;
    }
}
