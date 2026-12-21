import { BinaryHeapLite } from "@ayaexptech/arcane";
import type { PriorityQueueEntry } from "../types.ts";
import { ObjectBinaryHeap } from "./object-heap.ts";
import { ScanPriorityQueue } from "./scan.ts";
import { SortPriorityQueue } from "./sort.ts";

export { BinaryHeapLite, ObjectBinaryHeap, ScanPriorityQueue, SortPriorityQueue };

/**
 * スライドで紹介する順に並べたベンチマーク対象の Priority Queue 実装一覧。
 */
export const PRIORITY_QUEUE_ENTRIES: readonly PriorityQueueEntry[] = [
    {
        id: "sort",
        label: "ソート実装",
        complexity: "push O(1) / pop O(N log N)",
        create: (compareFn) => new SortPriorityQueue(compareFn),
    },
    {
        id: "scan",
        label: "走査実装",
        complexity: "push O(1) / pop O(N)",
        create: (compareFn) => new ScanPriorityQueue(compareFn),
    },
    {
        id: "object-heap",
        label: "オブジェクト実装 (二分ヒープ)",
        complexity: "push O(log N) / pop O(log N)",
        create: (compareFn) => new ObjectBinaryHeap(compareFn),
    },
    {
        id: "array-heap",
        label: "配列実装 (Arcane BinaryHeapLite)",
        complexity: "push O(log N) / pop O(log N)",
        create: (compareFn) => new BinaryHeapLite(compareFn),
    },
];
