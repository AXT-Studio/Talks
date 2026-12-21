import type { CompareFn, PriorityQueue } from "../types.ts";

/**
 * オブジェクト表現の完全二分木で使うノード。
 * 親・左子・右子への参照をそれぞれ保持する。
 *
 * @template T - ノードが保持する値の型
 */
class HeapNode<T> {
    value: T;
    parent: HeapNode<T> | null = null;
    left: HeapNode<T> | null = null;
    right: HeapNode<T> | null = null;

    constructor(value: T) {
        this.value = value;
    }
}

/**
 * ノードをオブジェクトとポインタ参照で表現する二分ヒープ (Priority Queue)。
 * 配列表現 (`BinaryHeapLite`) との比較用であり、内部配列を一切持たない。
 *
 * @remarks
 * - `push`: `O(log N)`
 * - `pop`: `O(log N)`
 * - `peek`: `O(1)`
 * - 配列表現と同じく「値を退避してずらす」sift 手法を使い、データ構造表現の差を純粋に比較する。
 *
 * @template T - 格納する要素の型
 */
export class ObjectBinaryHeap<T> implements PriorityQueue<T> {
    #root: HeapNode<T> | null = null;
    #size = 0;
    #compareFn: CompareFn<T>;

    /**
     * 新しい `ObjectBinaryHeap` インスタンスを作成する。
     *
     * @param compareFn - 比較関数 (`a` の優先度が高いなら負を返す)
     */
    constructor(compareFn: CompareFn<T>) {
        this.#compareFn = compareFn;
    }

    /** 現在の要素数 */
    get size(): number {
        return this.#size;
    }

    /**
     * 1-indexed 番号 `index` (`index >= 2`) のノードの親ノードを取得する。
     * `parentIndex = index >>> 1` の2進表現 (最上位ビット除く) に従って根からたどる。
     */
    #getParentNode(index: number): HeapNode<T> {
        let current = this.#root;
        if (current === null) {
            throw new Error("ヒープの内部状態が不正です (root が null)。");
        }
        const parentIndex = index >>> 1;
        if (parentIndex > 1) {
            // 最上位の 1 のすぐ下のビットから下位ビットへたどる
            for (let bit = 1 << (30 - Math.clz32(parentIndex)); bit > 0; bit >>>= 1) {
                const next: HeapNode<T> | null = (parentIndex & bit) === 0 ? current.left : current.right;
                if (next === null) {
                    throw new Error("ヒープの内部状態が不正です (子ノードが null)。");
                }
                current = next;
            }
        }
        return current;
    }

    /** 指定ノードから根方向へ値をずらしてヒープ条件を回復する */
    #upHeap(startNode: HeapNode<T>): void {
        let current = startNode;
        const value = current.value;
        while (current.parent !== null) {
            const parent = current.parent;
            if (this.#compareFn(value, parent.value) < 0) {
                current.value = parent.value;
                current = parent;
            } else {
                break;
            }
        }
        if (current !== startNode) {
            current.value = value;
        }
    }

    /** 指定ノードから葉方向へ値をずらしてヒープ条件を回復する */
    #downHeap(startNode: HeapNode<T>): void {
        let current = startNode;
        const value = current.value;
        while (current.left !== null) {
            const left = current.left;
            const right = current.right;
            const target = right !== null && this.#compareFn(right.value, left.value) < 0 ? right : left;
            if (this.#compareFn(target.value, value) < 0) {
                current.value = target.value;
                current = target;
            } else {
                break;
            }
        }
        if (current !== startNode) {
            current.value = value;
        }
    }

    /** 新しいノードを末尾に連結し、up-heap でヒープ条件を満たす位置へ配置する */
    push(value: T): void {
        const node = new HeapNode(value);
        this.#size++;
        if (this.#root === null) {
            this.#root = node;
            return;
        }
        const parent = this.#getParentNode(this.#size);
        node.parent = parent;
        if ((this.#size & 1) === 0) {
            parent.left = node;
        } else {
            parent.right = node;
        }
        this.#upHeap(node);
    }

    /** ルートの最優先要素を削除して返し、末尾ノードの値を根へ移して down-heap する */
    pop(): T | undefined {
        if (this.#root === null) {
            return undefined;
        }
        const top = this.#root.value;
        if (this.#size === 1) {
            this.#root = null;
            this.#size = 0;
            return top;
        }
        const lastIndex = this.#size;
        const parent = this.#getParentNode(lastIndex);
        let lastNode: HeapNode<T> | null;
        if ((lastIndex & 1) === 0) {
            lastNode = parent.left;
            parent.left = null;
        } else {
            lastNode = parent.right;
            parent.right = null;
        }
        if (lastNode === null) {
            throw new Error("ヒープの内部状態が不正です (末尾ノードが null)。");
        }
        lastNode.parent = null;
        this.#size--;
        this.#root.value = lastNode.value;
        this.#downHeap(this.#root);
        return top;
    }

    /** ルートの最優先要素を削除せずに返す */
    peek(): T | undefined {
        return this.#root?.value;
    }

    /** すべてのノード参照を破棄してヒープを空にする */
    clear(): void {
        this.#root = null;
        this.#size = 0;
    }
}
