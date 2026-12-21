import assert from "node:assert/strict";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PRIORITY_QUEUE_ENTRIES } from "./implementations/index.ts";
import { createMulberry32, generateNumbers } from "./prng.ts";
import type { PriorityQueueEntry } from "./types.ts";

const compareAsc = (a: number, b: number): number => a - b;

/**
 * 入力配列をすべて `push` したあと、`size` と `peek` を確認しながら全要素を `pop` し、
 * 昇順ソート結果と一致することを検証する。
 */
function assertPushAllThenPopAll(entry: PriorityQueueEntry, caseName: string, input: readonly number[]): void {
    const pq = entry.create<number>(compareAsc);
    for (const value of input) {
        pq.push(value);
    }
    assert.equal(pq.size, input.length, `${entry.id} (${caseName}): push 後の size が一致しません`);

    const expected = [...input].sort(compareAsc);
    const actual: number[] = [];
    for (let i = 0; i < expected.length; i++) {
        assert.equal(pq.peek(), expected[i], `${entry.id} (${caseName}): peek() が一致しません (i=${i})`);
        const popped = pq.pop();
        assert.equal(popped, expected[i], `${entry.id} (${caseName}): pop() が一致しません (i=${i})`);
        actual.push(popped);
        assert.equal(pq.size, expected.length - i - 1, `${entry.id} (${caseName}): pop 後の size が一致しません`);
    }
    assert.deepEqual(actual, expected, `${entry.id} (${caseName}): 取り出し順序が一致しません`);
    assert.equal(pq.peek(), undefined, `${entry.id} (${caseName}): 空キューの peek() が undefined ではありません`);
    assert.equal(pq.pop(), undefined, `${entry.id} (${caseName}): 空キューの pop() が undefined ではありません`);
}

/**
 * `push` / `pop` / `peek` を交互に実行し、参照用の配列と常に結果が一致することを検証する。
 */
function assertInterleavedOperations(entry: PriorityQueueEntry): void {
    const pq = entry.create<number>(compareAsc);
    const reference: number[] = [];
    const next = createMulberry32(99991);

    for (let step = 0; step < 600; step++) {
        const shouldPush = reference.length === 0 || next() % 10 < 6;
        if (shouldPush) {
            const value = next() % 100;
            pq.push(value);
            reference.push(value);
            assert.equal(pq.size, reference.length, `${entry.id} (interleaved): push 後の size が一致しません`);
        } else {
            reference.sort((a, b) => b - a);
            const expected = reference.pop();
            assert.equal(pq.peek(), expected, `${entry.id} (interleaved): peek() が一致しません (step=${step})`);
            assert.equal(pq.pop(), expected, `${entry.id} (interleaved): pop() が一致しません (step=${step})`);
            assert.equal(pq.size, reference.length, `${entry.id} (interleaved): pop 後の size が一致しません`);
        }
    }

    pq.clear();
    assert.equal(pq.size, 0, `${entry.id} (clear): clear() 後の size が 0 ではありません`);
    assert.equal(pq.peek(), undefined, `${entry.id} (clear): clear() 後の peek() が undefined ではありません`);
    assert.equal(pq.pop(), undefined, `${entry.id} (clear): clear() 後の pop() が undefined ではありません`);
}

/**
 * 指定されたすべての Priority Queue 実装が正しく動作することを検証する。
 *
 * @param entries - 検証対象の実装一覧 (省略時は全実装)
 */
export function verifyImplementations(entries: readonly PriorityQueueEntry[] = PRIORITY_QUEUE_ENTRIES): void {
    const randomInput = generateNumbers(1000, 42);
    const nextDup = createMulberry32(12345);
    const duplicateInput = Array.from({ length: 500 }, () => nextDup() % 20);
    const ascendingInput = Array.from({ length: 200 }, (_, i) => i);
    const descendingInput = Array.from({ length: 200 }, (_, i) => 199 - i);

    for (const entry of entries) {
        // 空キューの初期状態
        const empty = entry.create<number>(compareAsc);
        assert.equal(empty.size, 0, `${entry.id} (empty): 初期 size が 0 ではありません`);
        assert.equal(empty.peek(), undefined, `${entry.id} (empty): 初期 peek() が undefined ではありません`);
        assert.equal(empty.pop(), undefined, `${entry.id} (empty): 初期 pop() が undefined ではありません`);

        // 単一要素と clear()
        empty.push(42);
        assert.equal(empty.size, 1, `${entry.id} (single): push 後の size が 1 ではありません`);
        assert.equal(empty.peek(), 42, `${entry.id} (single): peek() が 42 ではありません`);
        empty.clear();
        assert.equal(empty.size, 0, `${entry.id} (single-clear): clear() 後の size が 0 ではありません`);
        assert.equal(
            empty.pop(),
            undefined,
            `${entry.id} (single-clear): clear() 後の pop() が undefined ではありません`,
        );

        // 各パターンの push -> pop 検証
        assertPushAllThenPopAll(entry, "single", [7]);
        assertPushAllThenPopAll(entry, "random-1000", randomInput);
        assertPushAllThenPopAll(entry, "duplicates-500", duplicateInput);
        assertPushAllThenPopAll(entry, "ascending-200", ascendingInput);
        assertPushAllThenPopAll(entry, "descending-200", descendingInput);

        // 交互操作と clear() の検証
        assertInterleavedOperations(entry);
    }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    verifyImplementations();
    console.log(`検証成功: ${PRIORITY_QUEUE_ENTRIES.length} 件の Priority Queue 実装すべてがパスしました。`);
}
