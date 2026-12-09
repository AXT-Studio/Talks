---
title: 'How to create slides using "AXT Presen''it!"'
description: Presen'it!の対応記法を実例付きで
theme: dark
hue: 281.44
date: 2026-11-23
footer: 'How to create slides using "AXT Presen''it!" ― Ayasaka-Koto (AyaExpTech)'
rawHTML: true
---

# How to create slides using "AXT Presen'it!"

Last update: 2026-11-23 (ver2.1.3)

<!-- presen-it! slide-break -->

## 注意

このスライドでは記法の説明しかしません

他の使い方は[README](https://github.com/AXT-Studio/presen-it#readme)読んでください

<!-- presen-it! slide-break -->

## 目次

- frontmatter
- 改ページ
- 改カラム
- ページの見出し
- 発表者ノート
- 一般的なmarkdown
- GitHub Flavored Markdown (表, 取り消し線, タスクリスト, アラート(脚注))
- コードブロック
- 数式
- Mermaid
- Raw HTML
- Reveal (段階表示)

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## frontmatter

<!-- presen-it! slide-break -->

## frontmatter設定

スライドになるmarkdownファイルの先頭にfrontmatterを書いて、スライド全体の設定を変えることができます

```md
---
title: 'How to create slides using "AXT Presen''it!"'
theme: dark
hue: 281.44
---
```

<!-- presen-it! slide-break -->

## 主な設定項目

完全なリストはREADME見てほしいんですが、使い所多そうなやつだけピックアップしておきます

- 色を変えたい
    - `theme`: `light`か`dark`の2択です。このスライドは`dark`
    - `hue`: 色使いの色相だけ指定できます。oklch色空間の`h`です。このスライドは`281.44`
- アニメーションを切りたい
    - `pageTransition.duration`と`animation.duration`を`0`にしてください
    - ページ遷移の方は`pageTransition.type`を`none`にしてもよいです
    - Tips: `prefers-reduced-motion`メディア特性がついてたら自動でアニメーションが切れます
- 左下に常にスライドタイトルを表示しておきたい
    - 今やってますね
    - `footer`で表示する文字列を指定すればよいです

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## 改ページ

<!-- presen-it! slide-break -->

## 改ページdirective

↓単独行にこれを書きます

```
<!-- presen-it! slide-break -->
```

<!-- presen-it! slide-break (center-x=true) -->

## 左右中央揃え

↓これを書くと左右中央揃えにできます

```
<!-- presen-it! slide-break (center-x=true) -->
```

<!-- presen-it! slide-break (center-y=false) -->

## 上下上揃え

↓これを書くと上下上揃えにできます

```
<!-- presen-it! slide-break (center-y=false) -->
```

<!-- presen-it! slide-break (center-x=true&center-y=false) -->

## 上下上・左右中央揃え

↓これを書くと両方重ねがけできます

```
<!-- presen-it! slide-break (center-x=true&center-y=false) -->
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## 改カラム

<!-- presen-it! slide-break -->

## 改カラムdirective

↓単独行にこれを書きます

```
<!-- presen-it! column-break -->
```

<!-- presen-it! column-break -->

このように複数列にすることができます

<!-- presen-it! slide-break -->

## 改カラムの限界

一応限界はないけどほどほどにしておきましょう

<!-- presen-it! column-break -->

まあ3列くらいが上限かと

<!-- presen-it! column-break -->

※4列以上作るとビルドで警告が出ます

<!-- presen-it! slide-break -->

## 改カラムの整列方向指定

<!-- presen-it! column-break (center-x=true) -->

カラムに対しても整列方向指定ができます

```
<!-- presen-it! column-break (center-x=true) -->
```

<!-- presen-it! column-break (center-y=false) -->

カラムに対しても整列方向指定ができます

```
<!-- presen-it! column-break (center-y=false) -->
```

<!-- presen-it! column-break (center-x=true&center-y=false) -->

カラム側の指定はページ側の指定を上書きします

```
<!-- presen-it! column-break (center-x=true&center-y=false) -->
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## ページの見出し

<!-- presen-it! slide-break -->

## ページの見出し

`<!-- presen-it! slide-break -->`の直後に続く`h2`はページの見出しとしてページ上側に来ます

```md
<!-- presen-it! slide-break -->

## ページの見出し

`<!-- presen-it! slide-break -->`の直後に続く`h2`はページの見出しとしてページ上側に来ます
```

<!-- presen-it! slide-break -->

## Tips: 先頭のh2タグを上部に固定したくないとき

少々非自明ですが、`slide-break`の直後に`column-break`を置けばよいです

↓これは次のページのmarkdown

```md
<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## 発表者ノート
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## 発表者ノート

<!-- presen-it! slide-break -->

## 発表者ノートの書き方

<!--
これは発表者ビューでも表示されませんよ〜
-->

各ページ最後の通常HTMLコメントが発表者ノートとして扱われます。
ページ下部のメニューから「発表者ビュー」を開いてみてください。

```md
<!-- presen-it! slide-break -->

## 発表者ノートの書き方

<!--
これは発表者ビューでも表示されませんよ〜
-->

各ページ最後の通常HTMLコメントが発表者ノートとして扱われます。
ページ下部のメニューから「発表者ビュー」を開いてみてください。

(※再帰になってしまうのでコードブロック省略)

<!--
これが発表者ビューでだけ表示されますよ〜
-->
```

<!--
これが発表者ビューでだけ表示されますよ〜
-->

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## 一般的なmarkdown

<!-- presen-it! slide-break -->

## 一般的なmarkdownはだいたい使えます

1. **太字**、_斜体_、[リンク](https://youtu.be/dQw4w9WgXcQ)は当然使えます
2. 今使ってますが箇条書きも使えます
    - `ul`も`ol`も使えます
3. `インラインコード`も使えます

```md
1. **太字**、_斜体_、[リンク](https://youtu.be/dQw4w9WgXcQ)は当然使えます
2. 今使ってますが箇条書きも使えます
    - `ul`も`ol`も使えます
3. `インラインコード`も使えます
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## GitHub Flavored Markdown

<!-- presen-it! slide-break -->

## 表

| XOR |   0   |   1   |
| :-: | :---: | :---: |
|  0  |   0   | **1** |
|  1  | **1** |   0   |

<!-- presen-it! column-break -->

```md
| XOR |   0   |   1   |
| :-: | :---: | :---: |
|  0  |   0   | **1** |
|  1  | **1** |   0   |
```

※整列方向指定は無視されます

<!-- presen-it! slide-break -->

## 取り消し線

~~こう~~

```md
~~こう~~
```

<!-- presen-it! slide-break -->

## タスクリスト

- [ ] 未完了
- [x] 完了

```md
- [ ] 未完了
- [x] 完了
```

<!-- presen-it! slide-break -->

## アラート(脚注)

> [!NOTE]
> 対応しているワードは`NOTE`・`TIP`・`IMPORTANT`・`WARNING`・`CAUTION`です

```md
> [!NOTE]
> 対応しているワードは`NOTE`・`TIP`・`IMPORTANT`・`WARNING`・`CAUTION`です
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## コードブロック

<!-- presen-it! slide-break -->

## コードブロックのSyntax Highlighting

ShikiでSyntax Highlightがつきます

```ts
console.log("Hello");
```

↑

````md
```ts
console.log("Hello");
```
````

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## 数式

<!-- presen-it! slide-break -->

## 数式(KaTeX)

<!-- presen-it! column-break -->

KaTeXが入ってるので数式がかけます。

$E = mc^2$

$$
\begin{equation*}
op(a,b)=
\begin{cases}
b & \text{if }a = -1\text{,} \\
a & \text{if }b = -1\text{,} \\
a & \text{if }a = b\text{,} \\
\mathrm{false} & \text{otherwise.} \\
\end{cases}
\end{equation*}
$$

<!-- presen-it! column-break -->

```md
$E = mc^2$
```

```md
$$
\begin{equation*}
op(a,b)=
\begin{cases}
b & \text{if }a = -1\text{,} \\
a & \text{if }b = -1\text{,} \\
a & \text{if }a = b\text{,} \\
\mathrm{false} & \text{otherwise.} \\
\end{cases}
\end{equation*}
$$
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## Mermaid

<!-- presen-it! slide-break -->

## Mermaid図

言語名が`mermaid`のコードブロックが図に置き換わります。
(ただし、[`beautiful-mermaid`](https://github.com/lukilabs/beautiful-mermaid)が対応しているものに限ります)

```mermaid
graph LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Process]
    B -->|No| D[End]
    C --> D
```

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
    PRODUCT ||--o{ LINE_ITEM : "is in"
```

<!-- presen-it! column-break -->

````md
```mermaid
graph LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Process]
    B -->|No| D[End]
    C --> D
```

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ LINE_ITEM : contains
    PRODUCT ||--o{ LINE_ITEM : "is in"
```
````

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## Raw HTML

<!-- presen-it! slide-break -->

## Raw HTML有効化設定

markdownにない記法とかでどうしても生のHTMLを書きたいよ〜ってとき
デフォルトでOFFなのでfrontmatterで有効にしてください。

```md
---
rawHTML: true
---
```

<!-- presen-it! slide-break -->

## Raw HTML

HTMLがそのまま書けます。悪用できるので注意。

<b style="font-size:3em">例: でかい文字がかけます！！</b>
<span style="font-size:.85em;opacity:.85">逆に、こういうちっちゃい文字書くのにも使える</span>

```md
<b style="font-size:3em">例: でかい文字がかけます！！</b>
<span style="font-size:.85em;opacity:.85">逆に、こういうちっちゃい文字書くのにも使える</span>
```

<!-- presen-it! slide-break -->
<!-- presen-it! column-break -->

## Reveal (段階表示)

<!-- presen-it! slide-break -->

## Reveal directive

基本形は以下のような形

```
<!-- presen-it! reveal (at=1) -->
```

- `(at=N)`は省略すると`(at=0)`扱い
- `at`で指定するのは非負整数で、「何ステップ進めたら表示されるか？」

<!-- presen-it! slide-break -->

## Reveal directiveの効果範囲 (1)

効果範囲は「書いたところの後ろ、次のReveal directiveか改ページまで」です

```md
<!-- presen-it! reveal (at=1) -->

1回目で表示

<!-- presen-it! reveal (at=2) -->

2回目で表示

<!-- presen-it! column-break -->

Revealの効果範囲はカラムをまたぎます
```

たとえば↑を書くと……

<!-- presen-it! reveal (at=1) -->

1回目で表示

<!-- presen-it! reveal (at=2) -->

2回目で表示

<!-- presen-it! column-break -->

Revealの効果範囲はカラムをまたぎます

<!-- presen-it! slide-break -->

## Reveal directiveの効果範囲 (2)

変なこともできます、の例

<!-- presen-it! reveal (at=1) -->

1<!-- presen-it! reveal (at=2) -->2<!-- presen-it! reveal (at=4) -->4<!-- presen-it! reveal (at=3) -->3<!-- presen-it! reveal (at=6) -->6

ステップ送っても表示されないタイミングを作ることもできる(今回は`5`がそれ)

- 箇条書きも<!-- presen-it! reveal (at=7) -->
- 順番に出せる

<!-- presen-it! reveal -->

> [!TIP]
> 先に表示しておきたいものは`<!-- presen-it! reveal -->`のあとに置けばOK

<!-- presen-it! column-break -->

<!-- presen-it! reveal -->

```md
変なこともできます、の例

<!-- presen-it! reveal (at=1) -->

1<!-- presen-it! reveal (at=2) -->2<!-- presen-it! reveal (at=4) -->4<!-- presen-it! reveal (at=3) -->3<!-- presen-it! reveal (at=6) -->6

ステップ送っても表示されないタイミングを作ることもできる(今回は`5`がそれ)

- 箇条書きも<!-- presen-it! reveal (at=7) -->
- 順番に出せる

<!-- presen-it! reveal -->

> [!TIP]
> 先に表示しておきたいものは`<!-- presen-it! reveal -->`のあとに置けばOK
```

<!-- presen-it! slide-break (center-x=true) -->

# How to create slides using "AXT Presen'it!"

Thank you for reading!
