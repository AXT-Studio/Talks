# Priority Queue ベンチマーク

TSKaigi Mashup #6 × 五反田.ts の発表スライドで紹介する 4 種類の Priority Queue（優先度付きキュー）実装について、挿入・取り出し性能を比較するためのベンチマークスクリプト群です。

## 比較対象の実装

| ID            | 実装                               | `push` / `pop` の計算量 | 内容                                                                             |
| ------------- | ---------------------------------- | ----------------------- | -------------------------------------------------------------------------------- |
| `sort`        | ソート実装                         | `O(1)` / `O(N log N)`   | 取り出しのたびに配列全体を降順ソートして末尾を `pop`                             |
| `scan`        | 走査実装                           | `O(1)` / `O(N)`         | 取り出しのたびに先頭から線形走査し、`splice` で削除                              |
| `object-heap` | オブジェクト実装 (二分ヒープ)      | `O(log N)` / `O(log N)` | 親・左右子の参照を持つノードオブジェクトで構成した完全二分木                     |
| `array-heap`  | 配列実装 (Arcane `BinaryHeapLite`) | `O(log N)` / `O(log N)` | [`@ayaexptech/arcane`](https://jsr.io/@ayaexptech/arcane) の配列ベース二分ヒープ |

## ワークロード

- 各操作回数 `N`（既定: `2,000` 以上 `50,000` 以下の `2,000` 刻み、計 25 点）について、決定的乱数（Mulberry32）で同じ `push` / `pop` 操作列を生成
- 各ステップでは現在の要素数を `L` とし、確率 `L / N` で `pop`、確率 `1 - L / N` で `push` を選択（`L = 0` のときは必ず `push` になるため、空キューへの `pop` は発生しない）
- 最適化による計算省略を防ぐため、全 `pop` 結果から XOR チェックサムを計算し、全実装で一致することを検証
- 各 `(実装, N)` は 10 回実行し、全試行の計測値（および中央値・最小値・最大値）を記録

> **補足（`sort` 実装と V8 TimSort）**: インプレースの `Array.prototype.sort`（TimSort）は既存のソート済み区間を高速に検出してマージするため、`push` と `pop` をランダムに混ぜても直前の `pop` 後に整列済みの先頭部分がそのまま残り、全体は $O(N^2 \log N)$ より $O(N^2)$ に近い伸び方になります。

## ファイル構成

- `types.ts` — 共通インターフェース定義
- `prng.ts` — 決定的乱数生成ユーティリティ（Mulberry32・操作列生成）
- `implementations/`
    - `sort.ts` — ソート実装
    - `scan.ts` — 走査実装
    - `object-heap.ts` — オブジェクト実装の二分ヒープ
    - `index.ts` — 全実装（`BinaryHeapLite` を含む）のエクスポートと一覧
- `verify.ts` — 各実装の正しさ検証スクリプト
- `run.ts` — ベンチマーク実行スクリプト
- `aggregate.ts` — `results.json` を平均値で集計して Markdown 表を出力するスクリプト

## 実行要件

- Node.js `22.18.0` 以上（TypeScript ファイルを直接実行可能なバージョン）
- リポジトリルートに `@ayaexptech/arcane` がインストールされていること

```sh
# インストール例 (リポジトリルート)
vp add -D jsr:@ayaexptech/arcane
```

## 使い方

```sh
# 1. 各実装の正しさ検証のみ実行
node src/slides/2026-12-21_tskaigi-mashup-6-gotanda-ts/benchmark/verify.ts

# 2. ベンチマーク実行 (既定: 全4実装, N=2,000..50,000, 各10回)
node src/slides/2026-12-21_tskaigi-mashup-6-gotanda-ts/benchmark/run.ts \
  --out src/slides/2026-12-21_tskaigi-mashup-6-gotanda-ts/benchmark/results.json

# 3. 保存した結果を平均値で集計
node src/slides/2026-12-21_tskaigi-mashup-6-gotanda-ts/benchmark/aggregate.ts

# 3. 条件を絞って実行し、結果を JSON 保存
node src/slides/2026-12-21_tskaigi-mashup-6-gotanda-ts/benchmark/run.ts \
  --only object-heap,array-heap \
  --sizes 10000,50000,100000,200000 \
  --out ./results.json
```

### 主なオプション

- `--only <ids>`: 実行する実装 ID をカンマ区切りで指定
- `--sizes <list>`: 計測する操作回数 `N` をカンマ区切りで指定
- `--trials <n>`: 各 `(実装, N)` の試行回数（既定: `10`）
- `--seed <n>`: 乱数シード値（既定: `20261221`）
- `--out <path>`: 結果を JSON ファイルとして保存
- `--skip-verify`: 実行前の正しさ検証をスキップ
- `--help`: ヘルプを表示
