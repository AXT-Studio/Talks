import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { cpus } from "node:os";
import { dirname, resolve } from "node:path";
import { performance } from "node:perf_hooks";
import { parseArgs } from "node:util";
import { PRIORITY_QUEUE_ENTRIES } from "./implementations/index.ts";
import { DEFAULT_SEED, POP_OP, generateOperations } from "./prng.ts";
import type { OperationWorkload } from "./prng.ts";
import type { PriorityQueueEntry, PriorityQueueId } from "./types.ts";
import { verifyImplementations } from "./verify.ts";

const DEFAULT_SIZES: readonly number[] = Array.from({ length: 25 }, (_, i) => (i + 1) * 2_000);
const DEFAULT_TRIALS = 10;
const WARMUP_SIZE = 1000;
const WARMUP_RUNS = 3;

const compareAsc = (a: number, b: number): number => a - b;

interface BenchmarkSample {
    readonly id: PriorityQueueId;
    readonly label: string;
    readonly n: number;
    readonly pushCount: number;
    readonly popCount: number;
    readonly finalSize: number;
    readonly trials: number;
    readonly medianMs: number;
    readonly minMs: number;
    readonly maxMs: number;
    readonly samplesMs: readonly number[];
    readonly checksum: number;
}

interface BenchmarkReport {
    readonly meta: {
        readonly nodeVersion: string;
        readonly platform: string;
        readonly arch: string;
        readonly cpuModel: string;
        readonly timestamp: string;
        readonly workload: "random-push-pop";
        readonly seed: number;
        readonly sizes: readonly number[];
        readonly trials: number;
    };
    readonly implementations: readonly {
        readonly id: PriorityQueueId;
        readonly label: string;
        readonly complexity: string;
    }[];
    readonly results: readonly BenchmarkSample[];
}

function printHelp(): void {
    console.log(`使い方:
  node run.ts [オプション]

オプション:
  --only <ids>          実行する実装IDをカンマ区切りで指定
                        (sort,scan,object-heap,array-heap)
  --sizes <list>        計測する操作回数 N をカンマ区切りで指定
                        (既定: 2000,4000,...,50000)
  --trials <n>          各 (実装, N) の試行回数 (既定: ${DEFAULT_TRIALS})
  --seed <n>            乱数シード値 (既定: ${DEFAULT_SEED})
  --out <path>          結果を JSON ファイルへ保存するパス
  --skip-verify         実行前の正しさ検証をスキップする
  --help                このヘルプを表示する`);
}

function parsePositiveInt(raw: string, flagName: string): number {
    if (!/^\d+$/.test(raw)) {
        throw new Error(`${flagName} には正の整数を指定してください: ${raw}`);
    }
    const value = Number(raw);
    if (!Number.isSafeInteger(value) || value <= 0) {
        throw new Error(`${flagName} には正の整数を指定してください: ${raw}`);
    }
    return value;
}

function parseNonNegativeInt(raw: string, flagName: string): number {
    if (!/^\d+$/.test(raw)) {
        throw new Error(`${flagName} には 0 以上の整数を指定してください: ${raw}`);
    }
    const value = Number(raw);
    if (!Number.isSafeInteger(value) || value < 0) {
        throw new Error(`${flagName} には 0 以上の整数を指定してください: ${raw}`);
    }
    return value;
}

function parseSizes(raw: string | undefined): number[] {
    if (raw === undefined) {
        return [...DEFAULT_SIZES];
    }
    const items = raw
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);
    if (items.length === 0) {
        throw new Error("--sizes には 1 つ以上の要素数を指定してください。");
    }
    return items.map((item) => parsePositiveInt(item, "--sizes"));
}

function parseEntries(raw: string | undefined): PriorityQueueEntry[] {
    if (raw === undefined) {
        return [...PRIORITY_QUEUE_ENTRIES];
    }
    const requested = raw
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean);
    if (requested.length === 0) {
        throw new Error("--only には 1 つ以上の実装IDを指定してください。");
    }
    const byId = new Map<string, PriorityQueueEntry>(PRIORITY_QUEUE_ENTRIES.map((entry) => [entry.id, entry]));
    const selected: PriorityQueueEntry[] = [];
    for (const id of requested) {
        const entry = byId.get(id);
        if (!entry) {
            throw new Error(`未知の実装IDです: ${id} (有効: ${PRIORITY_QUEUE_ENTRIES.map((e) => e.id).join(", ")})`);
        }
        if (!selected.includes(entry)) {
            selected.push(entry);
        }
    }
    return selected;
}

function median(values: readonly number[]): number {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function roundMs(ms: number): number {
    return Number(ms.toFixed(3));
}

/**
 * 指定実装に対してランダムな `push` / `pop` 操作列 `workload` を実行し、所要時間とチェックサムを返す。
 */
function runOnce(entry: PriorityQueueEntry, workload: OperationWorkload): { elapsedMs: number; checksum: number } {
    const pq = entry.create<number>(compareAsc);
    const ops = workload.ops;
    let checksum = 0;

    const start = performance.now();
    for (let i = 0; i < ops.length; i++) {
        const op = ops[i];
        if (op === POP_OP) {
            const value = pq.pop();
            if (value !== undefined) {
                checksum = (checksum ^ (value + i)) | 0;
            }
        } else {
            pq.push(op);
        }
    }
    const elapsedMs = performance.now() - start;

    assert.equal(pq.size, workload.finalSize, `${entry.id}: 全操作完了後の size が一致しません`);
    return { elapsedMs, checksum };
}

function printMarkdownSummary(
    entries: readonly PriorityQueueEntry[],
    sizes: readonly number[],
    results: readonly BenchmarkSample[],
): void {
    const lookup = new Map<string, BenchmarkSample>();
    for (const sample of results) {
        lookup.set(`${sample.id}:${sample.n}`, sample);
    }

    const header = ["N", ...entries.map((entry) => `${entry.label} (ms)`)];
    const separator = ["---:", ...entries.map(() => "---:")];
    console.log("\n## 結果サマリー (中央値, ms)\n");
    console.log(`| ${header.join(" | ")} |`);
    console.log(`| ${separator.join(" | ")} |`);
    for (const n of sizes) {
        const cells = entries.map((entry) => {
            const sample = lookup.get(`${entry.id}:${n}`);
            return sample ? sample.medianMs.toFixed(3) : "-";
        });
        console.log(`| ${n.toLocaleString("en-US")} | ${cells.join(" | ")} |`);
    }
}

function main(): void {
    const { values } = parseArgs({
        options: {
            only: { type: "string" },
            sizes: { type: "string" },
            trials: { type: "string" },
            seed: { type: "string" },
            out: { type: "string" },
            "skip-verify": { type: "boolean", default: false },
            help: { type: "boolean", default: false },
        },
        strict: true,
    });

    if (values.help) {
        printHelp();
        return;
    }

    const entries = parseEntries(values.only);
    const sizes = parseSizes(values.sizes);
    const trials = values.trials !== undefined ? parsePositiveInt(values.trials, "--trials") : DEFAULT_TRIALS;
    const seed = values.seed !== undefined ? parseNonNegativeInt(values.seed, "--seed") : DEFAULT_SEED;

    if (!values["skip-verify"]) {
        console.log("事前検証を実行中...");
        verifyImplementations(entries);
        console.log("事前検証パス\n");
    }

    const datasets = new Map<number, OperationWorkload>();
    for (const n of sizes) {
        if (!datasets.has(n)) {
            datasets.set(n, generateOperations(n, seed));
        }
    }
    const warmupData = generateOperations(WARMUP_SIZE, seed);
    const expectedChecksums = new Map<number, number>();
    const results: BenchmarkSample[] = [];

    for (const entry of entries) {
        console.log(`=== ${entry.label} [${entry.id}] (${entry.complexity}) ===`);
        for (let i = 0; i < WARMUP_RUNS; i++) {
            runOnce(entry, warmupData);
        }

        for (const n of sizes) {
            const workload = datasets.get(n);
            if (!workload) {
                throw new Error(`データセットが見つかりません: N=${n}`);
            }

            const samplesMs: number[] = [];
            let checksum = 0;

            for (let trial = 0; trial < trials; trial++) {
                const outcome = runOnce(entry, workload);
                if (trial === 0) {
                    checksum = outcome.checksum;
                    const expected = expectedChecksums.get(n);
                    if (expected === undefined) {
                        expectedChecksums.set(n, checksum);
                    } else {
                        assert.equal(
                            checksum,
                            expected,
                            `チェックサム不一致 (${entry.id}, N=${n}): expected=${expected}, actual=${checksum}`,
                        );
                    }
                } else {
                    assert.equal(
                        outcome.checksum,
                        checksum,
                        `試行間でチェックサム不一致 (${entry.id}, N=${n}, trial=${trial})`,
                    );
                }
                samplesMs.push(roundMs(outcome.elapsedMs));
            }

            const medianMs = roundMs(median(samplesMs));
            const minMs = roundMs(Math.min(...samplesMs));
            const maxMs = roundMs(Math.max(...samplesMs));
            results.push({
                id: entry.id,
                label: entry.label,
                n,
                pushCount: workload.pushCount,
                popCount: workload.popCount,
                finalSize: workload.finalSize,
                trials: samplesMs.length,
                medianMs,
                minMs,
                maxMs,
                samplesMs,
                checksum,
            });
            console.log(
                `  N=${n.toLocaleString("en-US").padStart(7)}: median=${medianMs.toFixed(3)} ms ` +
                    `(trials=${samplesMs.length}, min=${minMs.toFixed(3)}, max=${maxMs.toFixed(3)})`,
            );
        }
    }

    printMarkdownSummary(entries, sizes, results);

    if (values.out) {
        const cpuModel = cpus()[0]?.model ?? "unknown";
        const report: BenchmarkReport = {
            meta: {
                nodeVersion: process.version,
                platform: process.platform,
                arch: process.arch,
                cpuModel,
                timestamp: new Date().toISOString(),
                workload: "random-push-pop",
                seed,
                sizes,
                trials,
            },
            implementations: entries.map(({ id, label, complexity }) => ({ id, label, complexity })),
            results,
        };
        const outPath = resolve(values.out);
        mkdirSync(dirname(outPath), { recursive: true });
        writeFileSync(outPath, `${JSON.stringify(report, null, 4)}\n`, "utf8");
        console.log(`\nJSON レポートを保存しました: ${values.out}`);
    }
}

main();
