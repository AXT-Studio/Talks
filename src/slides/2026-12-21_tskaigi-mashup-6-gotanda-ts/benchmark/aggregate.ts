import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { PriorityQueueId } from "./types.ts";

interface BenchmarkSample {
    readonly id: PriorityQueueId;
    readonly label: string;
    readonly n: number;
    readonly trials: number;
    readonly medianMs: number;
    readonly minMs: number;
    readonly maxMs: number;
    readonly samplesMs: readonly number[];
}

interface BenchmarkReport {
    readonly meta: {
        readonly nodeVersion: string;
        readonly platform: string;
        readonly arch: string;
        readonly cpuModel: string;
        readonly timestamp: string;
        readonly workload: string;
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

interface AggregatedEntry {
    readonly id: PriorityQueueId;
    readonly label: string;
    readonly n: number;
    readonly trials: number;
    readonly meanMs: number;
    readonly medianMs: number;
    readonly minMs: number;
    readonly maxMs: number;
}

function roundMs(ms: number): number {
    return Number(ms.toFixed(3));
}

function mean(values: readonly number[]): number {
    if (values.length === 0) {
        throw new Error("空配列の平均値は計算できません。");
    }
    let sum = 0;
    for (const value of values) {
        sum += value;
    }
    return sum / values.length;
}

function main(): void {
    const scriptDir = dirname(fileURLToPath(import.meta.url));
    const inputPath = process.argv[2] ? resolve(process.argv[2]) : join(scriptDir, "results.json");
    const report = JSON.parse(readFileSync(inputPath, "utf8")) as BenchmarkReport;

    const lookup = new Map<string, AggregatedEntry>();
    for (const sample of report.results) {
        lookup.set(`${sample.id}:${sample.n}`, {
            id: sample.id,
            label: sample.label,
            n: sample.n,
            trials: sample.samplesMs.length,
            meanMs: roundMs(mean(sample.samplesMs)),
            medianMs: sample.medianMs,
            minMs: sample.minMs,
            maxMs: sample.maxMs,
        });
    }

    const { meta, implementations } = report;
    console.log(
        `環境: Node.js ${meta.nodeVersion} / ${meta.platform} ${meta.arch} (${meta.cpuModel}) | ` +
            `workload=${meta.workload} | seed=${meta.seed} | trials=${meta.trials}`,
    );

    const header = ["N", ...implementations.map((impl) => `${impl.label} (ms)`)];
    const separator = ["---:", ...implementations.map(() => "---:")];
    console.log("\n## 集計結果 (平均値, ms)\n");
    console.log(`| ${header.join(" | ")} |`);
    console.log(`| ${separator.join(" | ")} |`);

    for (const n of meta.sizes) {
        const cells = implementations.map((impl) => {
            const entry = lookup.get(`${impl.id}:${n}`);
            return entry ? entry.meanMs.toFixed(3) : "-";
        });
        console.log(`| ${n.toLocaleString("en-US")} | ${cells.join(" | ")} |`);
    }
}

main();
