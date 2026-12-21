/**
 * 再現性のためのデフォルト乱数シード値。
 */
export const DEFAULT_SEED = 20261221;

/**
 * 生成する整数の上限 (排他的)。
 * V8 の Smi (Small Integer) 範囲に収まる値にすることで、浮動小数点ボックス化を避ける。
 */
const MAX_VALUE = 1_000_000_000;

/**
 * 決定的擬似乱数生成器 (Mulberry32) を作成する。
 *
 * @param seed - 32ビット整数シード値
 * @returns 呼び出すたびに `[0, 2^32)` の符号なし 32 ビット整数を返す関数
 */
export function createMulberry32(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = Math.imul(state ^ (state >>> 15), state | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return (t ^ (t >>> 14)) >>> 0;
    };
}

/**
 * 決定的乱数を用いて `[0, 1_000_000_000)` の整数配列を生成する。
 *
 * @param count - 生成する要素数
 * @param seed - 乱数シード値 (省略時は {@link DEFAULT_SEED})
 * @returns 生成された整数配列
 */
export function generateNumbers(count: number, seed: number = DEFAULT_SEED): number[] {
    const next = createMulberry32(seed);
    return Array.from({ length: count }, () => next() % MAX_VALUE);
}

/**
 * 操作列の中で `pop()` を表すセンチネル値。
 * `push()` する値は常に `[0, 1_000_000_000)` の非負整数なので衝突しない。
 */
export const POP_OP = -1;

/**
 * 決定的乱数で生成された `push` / `pop` ランダム操作列とメタ情報。
 */
export interface OperationWorkload {
    /** `POP_OP` なら `pop()`、0 以上なら `push(op)` を表す操作列 */
    readonly ops: readonly number[];
    /** `push` の回数 */
    readonly pushCount: number;
    /** `pop` の回数 */
    readonly popCount: number;
    /** 全操作完了後の期待要素数 (`pushCount - popCount`) */
    readonly finalSize: number;
}

/**
 * 合計 `count` 回のランダムな `push` / `pop` 操作列を生成する。
 * 現在の要素数を `L` として、確率 `L / count` で `pop`、確率 `1 - L / count` で `push` を選ぶ。
 * `L === 0` のときは必ず `push` になるため、空の状態で `pop` することは発生しない。
 *
 * @param count - 合計操作回数 `N`
 * @param seed - 乱数シード値 (省略時は {@link DEFAULT_SEED})
 * @returns 生成された操作列と統計情報
 */
export function generateOperations(count: number, seed: number = DEFAULT_SEED): OperationWorkload {
    const next = createMulberry32(seed);
    const ops: number[] = [];
    let currentLength = 0;
    let pushCount = 0;
    let popCount = 0;

    for (let i = 0; i < count; i++) {
        const shouldPop = next() * count < currentLength * 0x1_0000_0000;
        if (shouldPop) {
            ops.push(POP_OP);
            currentLength--;
            popCount++;
        } else {
            ops.push(next() % MAX_VALUE);
            currentLength++;
            pushCount++;
        }
    }

    return {
        ops,
        pushCount,
        popCount,
        finalSize: currentLength,
    };
}
