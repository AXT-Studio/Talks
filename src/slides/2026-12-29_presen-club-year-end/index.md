---
title: Gemini・Antigravityで学ぶAIの良い働かせ方
description: AIをよりうまく働かせるにはどうすればいいだろうか？という悩みから始めて、Agent Skills, Orchestrator, swarmといった「AIをうまく働かせるための工夫」について紹介します。
date: 2026-12-29
event: "ZEN大プレゼン同好会 プレゼン忘年会2026"
footer: "Gemini・Antigravityで学ぶAIの良い働かせ方 ― Ayasaka-Koto (AyaExpTech) @ZEN大プレゼン同好会 プレゼン忘年会2026"
theme: dark
hue: 281.44
width: 1920
height: 1080
fontSize: 36
fontFamily:
    sans: [Ubuntu, "M PLUS 1", sans-serif]
    mono: ["M PLUS 1 Code", monospace]
break: soft
pageTransition:
    type: scroll
    duration: 0.25
animation:
    duration: 0.125
rawHTML: true
hideInList: true
---

<!-- presen-it! slide-break (center-x=true) -->

<style>
    * {text-autospace: normal;}
</style>

# Gemini・Antigravityで学ぶAIの良い働かせ方

2026-12-29 ― Ayasaka-Koto (AyaExpTech) @ZEN大プレゼン同好会 プレゼン忘年会2026

<!-- presen-it! slide-break -->

## 自己紹介

Handle Name: <span style="font-size:1.5em"><ruby>綾坂<rp>(</rp><rt>あやさか</rt><rp>)</rp></ruby>こと</span>

- 20歳 / ZEN大学 (知能情報社会学部) 2年生
- プログラミング(TypeScript)ができる
    - [AtCoder(Algo)](https://atcoder.jp/users/AXT_AyaKoto) <b style="color: #00C0C0">1321</b> / [Open Web Advocacy](https://open-web-advocacy.org/ja/)
- Faves: 音ゲー<span style="font-size:.85em;opacity:.85">(ホロドリ, Phigros)</span>, hololive<span style="font-size:.85em;opacity:.85">(Vtuber)</span>

詳しくはこれを見てください → https://axtech.dev/

<!-- presen-it! column-break (center-x=true) -->

![](https://axtech.dev/icons/Ayasaka-Koto/real.webp)

<!-- presen-it! slide-break -->

## 最近のAIすごいですよね〜

- 数学の未解決問題を解いた？！ <span style="font-size:.85em;opacity:.85">(まだ査読・合意は進行中)</span>
  <span style="font-size:.85em;opacity:.85">Arithmetic Tensor GeometryでABC予想もシャヌエルの予想($\pi + e$とかが超越数)も拡張リーマン予想も殴ってるらしくてやばい</span> <!-- presen-it! reveal (at=1) -->
- ShortsにもAI製動画たくさん出てますね〜
  <span style="font-size:.85em;opacity:.85">たぶんあれの多くはClaude Opus 5.5がコード書いて作ってそう</span> <!-- presen-it! reveal (at=2) -->
- 個人的にはMuseが市民権得ててびっくり
  <span style="font-size:.85em;opacity:.85">~~個人情報の取り扱いがカスでおなじみのMetaだぞ……？いいのかお前ら~~</span>

<!-- presen-it! slide-break -->

## 一方で、AIに仕事はできないという主張も……？

<article class="x-embed" aria-label="X（旧Twitter）の投稿の引用">
  <header class="x-embed-header">
    <div class="x-embed-author">
      <div class="x-embed-avatar" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2.25c-4.2 0-7.75 2.15-7.75 5.25 0 .69.56 1.25 1.25 1.25h13c.69 0 1.25-.56 1.25-1.25 0-3.1-3.55-5.25-7.75-5.25Z"/></svg>
      </div>
      <div class="x-embed-identity">
        <span class="x-embed-name">ユーザー</span>
        <span class="x-embed-handle">@hogefuga</span>
      </div>
    </div>
    <a class="x-embed-logo" href="https://x.com/oy5xn/status/2136386100960862642" target="_blank" rel="noopener noreferrer" aria-label="Xで投稿を開く">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    </a>
  </header>
  <p class="x-embed-body">というか、AIに事務職って本当にできるのか？😭<br>私のChatGPTに難しい計算させると、半分くらいの確率で間違えるぞアイツ</p>
  <footer class="x-embed-footer">
    <a class="x-embed-url" href="https://x.com/oy5xn/status/2136386100960862642" target="_blank" rel="noopener noreferrer">Xで元の投稿を見る</a>
  </footer>
</article>

<!-- presen-it! slide-break -->

## もしかして、お前ら無料版ChatGPT以外知らないのか……？

- たしかに、無料版ChatGPTだとカスかも
- 私はAI課金勢を1年ほどやっているのでもはや無料版の限界を忘れてたが、そういえばカスだったな……

<!-- presen-it! slide-break -->

## (今のところ)AIは銀の弾丸じゃない

- 金も払わずに適当に投げてすべてが解決するほど世界は甘くないぞ！
- まあおしゃべりするくらいなら現行無料のやつでもいいですけど <!-- presen-it! reveal (at=1) -->
- 逆に、**ちょっと金払ってちゃんと使えば“化ける”**

<!-- presen-it! slide-break -->

## AIを活用するために、知っておくと良いこと

<div class="bp-grid bp-cols-4">
  <article class="bp-card">
    <div class="bp-card-head">
      <span class="bp-index">01</span>
      <span class="bp-tag">MODEL</span>
    </div>
    <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/><path d="M12 8.25 15.75 12 12 15.75 8.25 12Z" stroke="var(--bp-accent)"/><circle cx="12" cy="12" r="1" fill="var(--bp-accent)" stroke="none"/></svg></div>
    <div class="bp-card-body">
      <div class="bp-card-title">モデルについて</div>
      <p class="bp-card-desc">モデルとハーネス、モデルを作っている会社、モデルの性能、Reasoning Effort……</p>
    </div>
  </article>
  <article class="bp-card">
    <div class="bp-card-head">
      <span class="bp-index">02</span>
      <span class="bp-tag">TOOLS</span>
    </div>
    <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M7.5 13 10 15.5 7.5 18" stroke="var(--bp-accent)"/><path d="M12.5 17.5h4" stroke="var(--bp-accent)"/><circle cx="6.5" cy="6.5" r="0.75" fill="currentColor" stroke="none"/><circle cx="9.5" cy="6.5" r="0.75" fill="currentColor" stroke="none"/></svg></div>
    <div class="bp-card-body">
      <div class="bp-card-title">手足を用意しよう</div>
      <p class="bp-card-desc">Function Calling (Tool Use), CLI, VM, MCP……</p>
    </div>
  </article>
  <article class="bp-card">
    <div class="bp-card-head">
      <span class="bp-index">03</span>
      <span class="bp-tag">CONTEXT</span>
    </div>
    <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 8h18"/><path d="M7 12h10"/><path d="M7 15.5h6"/><rect x="15" y="14" width="3" height="3.5" rx="0.5" stroke="var(--bp-accent)"/><path d="M6.5 5.5h5" stroke="var(--bp-accent)"/></svg></div>
    <div class="bp-card-body">
      <div class="bp-card-title">コンテキスト設計</div>
      <p class="bp-card-desc">Context Window, Agent Skill, MCP……</p>
    </div>
  </article>
  <article class="bp-card">
    <div class="bp-card-head">
      <span class="bp-index">04</span>
      <span class="bp-tag">AGENTS</span>
    </div>
    <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="5" rx="1" stroke="var(--bp-accent)"/><path d="M12 8v4M5 16v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2M12 12v4" stroke="var(--bp-accent)"/><rect x="3" y="16" width="4" height="5" rx="1"/><rect x="10" y="16" width="4" height="5" rx="1"/><rect x="17" y="16" width="4" height="5" rx="1"/></svg></div>
    <div class="bp-card-body">
      <div class="bp-card-title">手分けさせよう</div>
      <p class="bp-card-desc">Subagent, Orchestrator, Swarm……</p>
    </div>
  </article>
</div>

<!-- presen-it! slide-break -->

<!-- presen-it! column-break -->

## モデルについて

<!-- presen-it! slide-break -->

## 前提(1) モデルとハーネスって別で……

<div class="bp-arch">
  <p class="bp-lead">ChatGPTってモデルじゃないんですよ<span class="bp-lead-note" data-presenit-at="2">(ChatGPTはどっちかというとハーネスで、モデルはGPT)</span></p>
  <div class="bp-harness-shell" data-presenit-at="1">
    <div class="bp-layer-header">
      <div class="bp-layer-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10V5a1 1 0 0 1 1-1h5M22 4h5a1 1 0 0 1 1 1v5M28 22v5a1 1 0 0 1-1 1h-5M10 28H5a1 1 0 0 1-1-1v-5"/><rect x="10" y="10" width="12" height="12" rx="2" stroke-dasharray="2.5 2" stroke="var(--bp-accent)"/><path d="M16 4v6M16 22v6M4 16h6M22 16h6" stroke="var(--bp-accent)"/><circle cx="16" cy="4" r="1.25" fill="var(--bp-accent)" stroke="none"/><circle cx="16" cy="28" r="1.25" fill="var(--bp-accent)" stroke="none"/><circle cx="4" cy="16" r="1.25" fill="var(--bp-accent)" stroke="none"/><circle cx="28" cy="16" r="1.25" fill="var(--bp-accent)" stroke="none"/></svg></div>
      <div class="bp-layer-meta">
        <span class="bp-layer-label">HARNESS LAYER // 基盤・インターフェース</span>
        <div class="bp-layer-title">ハーネス: モデルを使っていろんなことをするための基盤(ソフトウェア)<span class="bp-layer-sub">雑に言えば手足とか目とかの脳以外</span></div>
      </div>
    </div>
    <div class="bp-model-core">
      <div class="bp-layer-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="18" height="18" rx="3"/><path d="M12 3v4M16 3v4M20 3v4M12 25v4M16 25v4M20 25v4M3 12h4M3 16h4M3 20h4M25 12h4M25 16h4M25 20h4"/><polygon points="16,10.5 21.5,16 16,21.5 10.5,16" stroke="var(--bp-accent)"/><circle cx="16" cy="16" r="1.75" fill="var(--bp-accent)" stroke="none"/></svg></div>
      <div class="bp-layer-meta">
        <span class="bp-layer-label">MODEL CORE // 推論エンジン</span>
        <div class="bp-layer-title">モデル: "思考"をやってるコアの部分<span class="bp-layer-sub">雑に言えば「脳」</span></div>
      </div>
    </div>
    <div class="bp-harness-ports" aria-hidden="true">
      <span class="bp-port">UI / CHAT</span>
      <span class="bp-port">TOOLS / CLI</span>
      <span class="bp-port">CONTEXT</span>
      <span class="bp-port">RUNTIME</span>
    </div>
  </div>
  <div class="bp-footnote" data-presenit-at="3">
    ハーネスはガチ沼で私も避けてるので今日は飛ばします
    <span class="bp-footnote-sub">とりあえずGemini使う人はChatじゃなくてTask使ってくれ、Chatのハーネスはカス</span>
  </div>
</div>

<!-- presen-it! reveal (at=3) -->

<!-- presen-it! slide-break -->

## 前提(2) 言語モデル以外もあるよ

<div class="bp-section">
  <div class="bp-grid bp-cols-4">
    <article class="bp-card" data-presenit-at="1">
      <div class="bp-card-head">
        <span class="bp-index">01</span>
        <span class="bp-tag">IMAGE</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 5"/><path d="M16 7.5v3M14.5 9h3" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">画像生成モデル</div>
        <p class="bp-card-desc">Nano Banana (Google), GPT Image (OpenAI), ……</p>
      </div>
    </article>
    <article class="bp-card" data-presenit-at="2">
      <div class="bp-card-head">
        <span class="bp-index">02</span>
        <span class="bp-tag">TRANSLATE</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="8.5" height="8.5" rx="1.5"/><path d="M5.5 9.5 7.25 6l1.75 3.5M6 8.5h2.5"/><rect x="12.5" y="11.5" width="8.5" height="8.5" rx="1.5"/><path d="M14.5 14.5h4.5M16.75 13.5v4.5M15 17.5l3.5-2"/><path d="M14.5 6.5h4v3M18.5 6.5l-1.5-1.5M9.5 17.5h-4v-3M5.5 17.5 7 19" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">翻訳モデル</div>
        <p class="bp-card-desc">PLaMo Translate (Preferred Elements), Hy-MT (Tencent), ……</p>
      </div>
    </article>
    <article class="bp-card" data-presenit-at="3">
      <div class="bp-card-head">
        <span class="bp-index">03</span>
        <span class="bp-tag">DECISION</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="4.5" cy="12" r="2"/><circle cx="19.5" cy="18" r="2"/><path d="M6.5 12h4l3 6h4"/><path d="M6.5 12h4l3-6h4" stroke="var(--bp-accent)"/><circle cx="19.5" cy="6" r="2" stroke="var(--bp-accent)"/><circle cx="19.5" cy="6" r="0.75" fill="var(--bp-accent)" stroke="none"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Decision Models</div>
        <p class="bp-card-desc">Jev (TypeSafe), Clef (Cloudflare), d-series (Liquid AI), ……</p>
      </div>
    </article>
    <article class="bp-card bp-card--dashed" data-presenit-at="4">
      <div class="bp-card-head">
        <span class="bp-index">04</span>
        <span class="bp-tag">MORE</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><circle cx="17" cy="7" r="3.5"/><polygon points="7,13.5 10.5,20.5 3.5,20.5"/><path d="M17 14v6M14 17h6" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">そのほかにも色々……</div>
      </div>
    </article>
  </div>
</div>

<!-- presen-it! reveal (at=5) -->

特化モデルは色々あるけど一般的には言語モデルをAIって言うと思うので一旦こいつらは無視！

<!-- presen-it! slide-break -->

## AIモデルシリーズいくつ知ってますか

<!-- presen-it! reveal (at=1) -->

- OpenAI **GPT**, Google **Gemini** <span style="font-size:.85em;opacity:.85">― さすがにここ2つはみんな知ってるとしていいか？</span><!-- presen-it! reveal (at=2) -->
- Anthropic **Claude** <span style="font-size:.85em;opacity:.85">― 3強に入るんですがこのあと出すもののほうが知名度は高いかも</span><!-- presen-it! reveal (at=3) -->
- SpaceXSI **Grok**, Meta **Muse** <span style="font-size:.85em;opacity:.85">― GrokはTwitter民は知ってるだろうし、Museも知名度高そう</span><!-- presen-it! reveal (at=4) -->
- **DeepSeek** <span style="font-size:.85em;opacity:.85">― プログラマー界隈ではかなり有名(めっちゃ安価な中華モデル)</span><!-- presen-it! reveal (at=5) -->
- Alibaba **Qwen**, MoonshotAI **Kimi**, Z.ai **GLM**, **MiniMax**, Tencent **Hy** <span style="font-size:.85em;opacity:.85">― その他中華モデルの前線</span><!-- presen-it! reveal (at=6) -->
- **Mistral**, Thinking Machines Lab **Inkling**, NVIDIA **Nemotron**, Amazon **Ergo** <span style="font-size:.85em;opacity:.85">― 欧米で頑張ってるところ</span><!-- presen-it! reveal (at=7) -->
- Preferred Elements **PLaMo**, **LLM-jp**, Third Intelligence **edama** <span style="font-size:.85em;opacity:.85">― 日本の前線 頑張れ！</span><!-- presen-it! reveal (at=8) -->

いっぱいある

<!-- presen-it! slide-break -->

## 同じシリーズに強いモデルと安いモデルがある場合がある

なんとなくの目安ですが、代表的なシリーズに絞ると概ねこういうイメージ

|   シリーズ | ![OpenAI](./assets/openai.svg) GPT | ![Google](./assets/google.svg) Gemini | ![Anthropic](./assets/anthropic.svg) Claude | ![Meta](./assets/meta.svg) Muse | ![DeepSeek](./assets/deepseek.svg) DeepSeek |
| ---------: | :--------------------------------: | :-----------------------------------: | :-----------------------------------------: | :-----------------------------: | :-----------------------------------------: |
|     最強格 |               Astra                |                Carbon                 |                    Fable                    |                                 |                                             |
|     準最強 |                Sol                 |                 Neon                  |                                             |             Wonder              |                                             |
| バランス型 |               Terra                |                Helium                 |                    Opus                     |              Spark              |                     Pro                     |
|       安い |                Luna                |            (旧Flash-Lite)             |                   Sonnet                    |              Ember              |                    Flash                    |
|     その下 |             (gpt-oss)              |                (Gemma)                |                    Haiku                    |            (Glimmer)            |                                             |

<!-- presen-it! slide-break -->

## Thinking (Reasoning) Effortによる差もある

- まず、「Thinking (Reasoning)」というものがあります
    - ざっくり「内部で思考(推論)を重ねてから答える」機能
    - 逆にThinkingしないのを指して「Instant」ということもある<!-- presen-it! reveal (at=1) -->
- Effortは推論の量(強度)で、調整できる
    - 概ね「low < medium < high < xhigh < max」みたいな感じ
    - 上げたほうが性能は良くなるが、上げすぎるとお金はかかるし思考しすぎでおかしくなったりする

<!-- presen-it! slide-break -->

## 差のつく要素が多すぎる！！

<div class="bp-section">
  <div class="bp-grid bp-cols-4">
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">01</span>
        <span class="bp-tag">SERIES</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="4.5" height="16" rx="1"/><rect x="9.75" y="4" width="4.5" height="16" rx="1" stroke="var(--bp-accent)"/><rect x="16.5" y="4" width="4.5" height="16" rx="1"/><path d="M4.5 7.5h1.5M18 7.5h1.5"/><path d="M11.25 7.5h1.5" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">モデルシリーズ</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">02</span>
        <span class="bp-tag">TIER</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="16.5" width="18" height="3.5" rx="1"/><rect x="5.5" y="10.25" width="13" height="3.5" rx="1"/><rect x="8" y="4" width="8" height="3.5" rx="1" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">同シリーズ内のTier</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">03</span>
        <span class="bp-tag">UPDATE</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.5 4.5v3.5h-3.5"/><path d="M12 15.5V9M9.5 11.5 12 9l2.5 2.5" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">同シリーズ・同Tierでも改善が入ったりする</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">04</span>
        <span class="bp-tag">REASONING</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17a8 8 0 1 1 16 0"/><path d="M6.5 17h1.5M16 17h1.5M12 9v1.5M7.4 11.4l1 1"/><path d="M12 17l4.2-4.8" stroke="var(--bp-accent)"/><circle cx="12" cy="17" r="1.5" fill="var(--bp-accent)" stroke="none"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Thinking (Reasoning)とそのEffort</div>
      </div>
    </article>
  </div>
  <p class="bp-caption">だからモデル名と推論強度を書かないとAIの性能に関する議論はできないんです</p>
</div>

<!--
「同シリーズ・同Tierでも改善が入ったりする」の例として「Opus 5.6 > Fable 5.2」に触れるとGood
-->

<!-- presen-it! slide-break -->

## 雑な選び方: ベンチマークを見る

- 最低限[Artificial Analysis](https://artificialanalysis.ai/)は見ようね
- とはいえベンチマークにのらない部分も多い
    - 喋り方や働き方のクセは、ある
    - GPT/Gemini/Claudeの3つは一度触るのが理想

<!-- presen-it! column-break (center-x=true) -->

![](./assets/screenshot-artificial-analysis.webp)

<!-- presen-it! slide-break -->

## 雑な選び方: 3強から適当に選ぶ

よほどこだわらない限りOpenAI GPT・Google Gemini・Anthropic Claudeの3強なら割とどれでもいい説はある

<!-- presen-it! reveal (at=1) -->

- 年払いはやめておけ (勢力図が週単位で変わりうる世界のため) <!-- presen-it! reveal (at=2) -->
- 通常価格月3000円前後のプランを契約していただけると
    - ChatGPT Plus, Google AI Pro, Claude Pro <!-- presen-it! reveal (at=3) -->
    - 1000円前後のプラン(ChatGPT Go, Google AI Plus)は課金の恩恵が小さいので避けてほしい

<!-- presen-it! slide-break -->

## 個人的おすすめ: Google AI Pro

2026年12月31日まで、日本の大学生・大学院生・高専生はGoogle AI Proが割引されるぞ！

- 月2900円 → 月720円
- 中断しなければ卒業まで割引価格が継続 <span style="font-size:.85em;opacity:.85">※18歳以上・最長4年・年1回の在学再認証あり</span>
- 今私が使ってて、とても満足しています

詳しくは → https://note.com/google_gemini/n/na2894f6aae1e

<!-- presen-it! slide-break (center-x=true) -->

## 余談: ChatGPT無料版のモデル

![](./assets/aa-index-gpt.webp)

<span style="font-size:.85em;opacity:.85">ChatGPT無料版は何もしなければ「GPT-6 Luna (Non-reasoning)」で、最強格の6.3 Astraとは約50点差がつく</span>
<span style="font-size:.85em;opacity:.85">仕事においては天と地の差で、その道のプロと中学生くらいの差はある</span>

<!-- presen-it! slide-break -->

<!-- presen-it! column-break -->

## 手足を用意しよう

<!-- presen-it! slide-break (center-x=true) -->

## モデルだけでは(ほぼ)なにもできない

![水槽の中の脳](./assets/brain-in-a-vat.svg)

お前は目隠しされて両手足縛られた状態で最高のパフォーマンスを発揮できますかって話

<!-- presen-it! slide-break -->

## モデルに手足を与える

「**Function Calling** (**Tool Use**)」というものがあります

<!-- presen-it! reveal (at=1) -->

- ざっくり「モデルが所定のコマンドを喋ったら、外部ツールを呼び出して結果をモデルに与える」仕組み
  <span style="font-size:.85em;opacity:.85">たとえば`get_weather tokyo`って言ったら今の東京の天気を気象庁から持ってくるプログラムを動かす、とか</span><!-- presen-it! reveal (at=2) -->
- Function Callingで使えるようなツールを用意してあげればAIにできることが増える<!-- presen-it! reveal (at=3) -->
- ハーネス側で基本的なものは用意してくれるが、ときに自分で足したりすることも必要

<!-- presen-it! slide-break -->

## モデルに与えるツールの例: CLI

黒画面に文字だけ操作するあれ
<span style="font-size:.85em;opacity:.85">文字情報を扱う言語モデルにとって、CLIはかなり「扱いやすいツール」なんですね</span>

<!-- presen-it! reveal (at=1) -->

- CLI自体の操作方法は大抵ハーネス側で用意してくれているので、純粋にCLIだけ用意すればOK<!-- presen-it! reveal (at=2) -->
- GitHub `gh`・Cloudflare `cf`など、自社サービスを触るためのCLIを用意している会社もそこそこある

<!-- presen-it! column-break (center-y=true) -->

<!-- presen-it! reveal (at=0) -->

<figure class="bp-terminal-frame">
  <div class="bp-terminal-meta">
    <span>TERMINAL // TOOL INTERFACE</span>
    <span class="bp-terminal-meta-accent">CLI</span>
  </div>
  <img src="./assets/cli-terminal.svg" alt="CLIツールの実行イメージ" class="bp-terminal-svg" />
</figure>

<!-- presen-it! slide-break -->

## モデルに与えるツールの例: PC自体

いっそPC1台与えてしまえばいいのでは？という発想でハーネス側がPC用意してくれていることもある

<!-- presen-it! reveal (at=1) -->

- Muse・ChatGPT Work・Gemini Task・Claude Coworkなどは、仮想的なPCを割り当てている<!-- presen-it! reveal (at=2) -->
- ユーザーが触ってるPCの操作権を渡すようなものもある(Computer Useとか、OpenAI Skydiveとか……)

<!-- presen-it! slide-break -->

## モデルに与えるツールの例: MCP

個人で作ることはあまりないが、サービスやってる会社だとMCPというものを提供してたりする

- 説明文書とかFunction Callingのコマンドとかがいい感じに全部載せになってると思えばOK

<!-- presen-it! slide-break -->

## モデルにツールを与えよう

<div class="bp-section">
  <div class="bp-grid bp-cols-3">
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">01</span>
        <span class="bp-tag">SHELL</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9.5 10 12 7 14.5" stroke="var(--bp-accent)"/><path d="M12 14.5h5" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">CLI</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">02</span>
        <span class="bp-tag">COMPUTER USE</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12.5" rx="2"/><path d="M8.5 20h7M12 16.5V20"/><path d="M10.5 8l4.5 2-2 .8-.8 2Z" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">PC(Computer Use)</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">03</span>
        <span class="bp-tag">PROTOCOL</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="5.5" height="10" rx="1.5"/><rect x="15.5" y="7" width="5.5" height="10" rx="1.5"/><path d="M8.5 10h7M8.5 14h7" stroke="var(--bp-accent)"/><circle cx="12" cy="10" r="1" fill="var(--bp-accent)" stroke="none"/><circle cx="12" cy="14" r="1" fill="var(--bp-accent)" stroke="none"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">MCP……</div>
      </div>
    </article>
  </div>
  <p class="bp-caption">ある程度はやってくれるが、自分で多少準備することも必要</p>
</div>

<!-- presen-it! slide-break -->

<!-- presen-it! column-break -->

## コンテキスト設計

<!-- presen-it! slide-break -->

## モデルにツールを与えても……

お気づきでしょうか、<!-- presen-it! reveal (at=1) -->コマンドが分からないとモデルはFunction Callingできないということに……

<!-- presen-it! reveal (at=2) -->

- モデルはすべてを知っているわけではない
    - とくに最近の出来事は知らなくて検索とかで補ったりする<!-- presen-it! reveal (at=3) -->
- じゃあ教える仕組みがほしいですよね

<!-- presen-it! slide-break -->

## 使い方や動き方を教える: Agent Skills

「**Agent Skills**」というものがあります

- ざっくり「コマンドの使い方とかのマニュアルを用意して適宜読んでもらう」仕組み
  <span style="font-size:.85em;opacity:.85">実物見ると分かるんですがまじで普通のテキストで書かれたマニュアル(と物によってはツールキット一式)です</span><!-- presen-it! reveal (at=1) -->
- 私も時々自作したりする
    - https://github.com/AXT-AyaKoto/agent-skills

<span style="font-size:.85em;opacity:.85">余談: さっき出てきたMCPはAgent Skillsを一緒に提供する仕組みもある (Skills over MCP)</span>

<!-- presen-it! slide-break -->

## 何でも教えれば良い訳では無い: Context Window

モデルの中で扱える「記憶」の量には限界がある

<!-- presen-it! reveal (at=1) -->

- 最強格モデルだと100万トークン、普通は10万〜50万トークンくらい <span style="font-size:.85em;opacity:.85">(普通の日本語は1文字0.7〜1.5トークン)</span>
- 記憶の量が増えるほど思考速度も遅くなる

<!-- presen-it! reveal (at=2) -->

Context Windowを空けるために、Agent Skillsは小さく的確につくることが大事！

<!-- presen-it! slide-break -->

<!-- presen-it! column-break -->

## 手分けさせよう

<!-- presen-it! slide-break -->

## とはいえ1つのモデルにすべてを任せるのは大変

<!-- presen-it! reveal (at=1) -->

- Context Windowに限界があったり<!-- presen-it! reveal (at=2) -->
- 並列作業ができなかったり<!-- presen-it! reveal (at=3) -->
- 高価なモデルにすべてを任せるとお金がかかったり

<!-- presen-it! slide-break -->

## 手分けさせる例: Subagent / Orchestrator

高価だけど強いモデルに、安価でそこそこのモデルの下っ端をつける

<!-- presen-it! reveal (at=1) -->

- Google Antigravityにはこれをやる「Orchestrator」という機能がついてて便利
    - 私はNeon(Medium/High)とHelium(Medium)の組み合わせで使っています
- 他のハーネスでも類似機能がついてることは多い
- Codex / Claude Code / AntigravityはCLIで呼び出せるので、結果的にSubagentが実現することもある

<!-- presen-it! slide-break -->

## 手分けさせる例: Swarm

調整役・実行役・検証役のAIエージェントを別々に立てて協働させる

<!-- presen-it! reveal (at=1) -->

- Antigravityには標準機能としてついててお手軽
    - https://antigravity.google/docs/swarm/?hl=ja
    - どうやら先行実装はKimi Code (Moonshot AI)らしい
    - Claude Codeも似た機能を持っているし、どうせそのうち他も類似機能を出す<!-- presen-it! reveal (at=2) -->
- 適切に分割できるタスクに対しては効果抜群
    - 完成までも速くなるし、大抵1セッションに頑張らせるより良いものができる
    - ただし利用枠の消費速度はかなり速い(そりゃそう)

<!-- presen-it! slide-break -->

## Swarmの実例

実はこのプレゼンツールもSwarmで作らせたものです <span style="font-size:.85em;opacity:.85">厳密にはリメイクだが</span>

- AyaExpTech Presen'it! (https://axt-studio.github.io/presen-it/)
- Gemini Neon(xhigh/high/medium), Helium(high/medium) 合計26体のswarm
- 素晴らしいものが完成してて満足

<!-- presen-it! slide-break -->

## 手分けさせる仕組みの試行錯誤

<div class="bp-section">
  <p class="bp-lead">一般人が楽に使える範囲だと……</p>
  <div class="bp-grid bp-cols-2">
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">01</span>
        <span class="bp-tag">HIERARCHY</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="3" width="7" height="5" rx="1.5" stroke="var(--bp-accent)"/><path d="M12 8v3.5M5 16v-2.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V16M12 11.5V16" stroke="var(--bp-accent)"/><circle cx="5" cy="18.5" r="2.25"/><circle cx="12" cy="18.5" r="2.25"/><circle cx="19" cy="18.5" r="2.25"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Subagent / Orchestrator</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact">
      <div class="bp-card-head">
        <span class="bp-index">02</span>
        <span class="bp-tag">MESH</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7.2" r="2.1"/><path d="M10.8 5.4 8.8 3M13.2 5.4 15.2 3"/><path d="M12 9.3c2.4 0 3.4 1.8 3.4 4.4 0 2.8-1.5 4.9-3.4 6.5-1.9-1.6-3.4-3.7-3.4-6.5 0-2.6 1-4.4 3.4-4.4ZM12 20.2v1.3"/><path d="M9.2 11.2C6.4 8.2 2.8 9.2 3.2 12.3c.4 2.1 3.3 2.2 5.5 1.3M14.8 11.2c2.8-3 6.4-2 6 1.1-.4 2.1-3.3 2.2-5.5 1.3" stroke="var(--bp-accent)"/><path d="M8.8 12.6h6.4M9 15.2h6M10.1 17.6h3.8" stroke="var(--bp-accent)"/><circle cx="4.5" cy="18" r="1" fill="var(--bp-accent)" stroke="none"/><circle cx="19.5" cy="18" r="1" fill="var(--bp-accent)" stroke="none"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Swarm</div>
      </div>
    </article>
  </div>
</div>

<!-- presen-it! slide-break -->

## 余談: AIガチ界隈だとこんなことを試みている人もいます

- 複数のAIモデルを協働させてバランスを取る
- 作ったプログラムが正しいことを「証明」させる <span style="font-size:.85em;opacity:.85">(Leanの形式証明を通す、みたいな……)</span>
- それらを全部手元のPCで完結させる (ローカルLLM) <span style="font-size:.85em;opacity:.85">← 本当に意味がわからない なぜ強いAIが動くPCを持ってるんだ</span>

<!-- presen-it! slide-break -->

<!-- presen-it! column-break -->

## まとめ

<!-- presen-it! slide-break -->

## AIに仕事をさせるための工夫

<div class="bp-section">
  <div class="bp-grid bp-cols-4">
    <article class="bp-card bp-card--compact" data-presenit-at="1">
      <div class="bp-card-head">
        <span class="bp-index">01</span>
        <span class="bp-tag">MODEL</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h4M12 7h8M4 12h10M18 12h2M4 17h6M14 17h6"/><circle cx="10" cy="7" r="2" stroke="var(--bp-accent)"/><circle cx="16" cy="12" r="2" stroke="var(--bp-accent)"/><circle cx="12" cy="17" r="2"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">適切なモデルとReasoning Effortの選定</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact" data-presenit-at="2">
      <div class="bp-card-head">
        <span class="bp-index">02</span>
        <span class="bp-tag">TOOLS</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4.5H6.5a1.5 1.5 0 0 0-1.5 1.5v3.5a2 2 0 0 1-1.5 2 2 2 0 0 1 1.5 2V17a1.5 1.5 0 0 0 1.5 1.5H8"/><path d="M16 4.5h1.5A1.5 1.5 0 0 1 19 6v3.5a2 2 0 0 0 1.5 2 2 2 0 0 0-1.5 2V17a1.5 1.5 0 0 1-1.5 1.5H16"/><path d="M10 12h4M12.5 9.5 15 12l-2.5 2.5" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Function Calling (Tool Use)で呼び出せるツールの整備</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact" data-presenit-at="3">
      <div class="bp-card-head">
        <span class="bp-index">03</span>
        <span class="bp-tag">CONTEXT</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8.5h10M7 12h6"/><path d="M7 16h7" stroke="var(--bp-accent)"/><path d="M14 16h3" stroke-opacity="0.35"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Agent SkillsとContext Windowの管理</div>
      </div>
    </article>
    <article class="bp-card bp-card--compact" data-presenit-at="4">
      <div class="bp-card-head">
        <span class="bp-index">04</span>
        <span class="bp-tag">COLLAB</span>
      </div>
      <div class="bp-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.5" r="2"/><circle cx="5.5" cy="17.5" r="2"/><circle cx="18.5" cy="17.5" r="2"/><circle cx="12" cy="12.5" r="2.75" stroke="var(--bp-accent)"/><path d="M12 6.5v3.25M7.2 16.3l2.6-2.1M16.8 16.3l-2.6-2.1" stroke="var(--bp-accent)"/></svg></div>
      <div class="bp-card-body">
        <div class="bp-card-title">Subagent/Orchestrator, SwarmなどによるAIどうしの協働</div>
      </div>
    </article>
  </div>
</div>

<!-- presen-it! reveal (at=5) -->

こういう大量の工夫をやっているからこそAI使ってる側は「AIは仕事を奪える」と思っている

<!-- presen-it! slide-break -->

## とりあえず最低限やってほしいこと

全部やるのは大変なので、最低限やってほしいことを

<!-- presen-it! reveal (at=1) -->

- ある程度強いモデルに、ちゃんと推論して答えてもらうこと<!-- presen-it! reveal (at=2) -->
- 今日紹介した工夫の存在だけ知っておくこと <span style="font-size:.85em;opacity:.85">(知ってれば出番が来たときに調べればいいのです)</span><!-- presen-it! reveal (at=3) -->
- <b style="font-size:1.33em">AIの性能を語るときはモデル・Reasoning Effort・ハーネスを明記すること</b>

<!-- presen-it! slide-break -->

## 再掲: Google AI Pro、2026年内なら大学生は安く手に入るぞ！

2026年12月31日まで、日本の大学生・大学院生・高専生はGoogle AI Proが割引されるぞ！

- 月2900円 → 月720円
- 中断しなければ卒業まで割引価格が継続 <span style="font-size:.85em;opacity:.85">※18歳以上・最長4年・年1回の在学再認証あり</span>
- 今私が使ってて、とても満足しています
- ずっと何かさせるとかしない限り、Gemini Neon(準最強格)がほぼ制限に引っかからずに使えます

詳しくは → https://note.com/google_gemini/n/na2894f6aae1e

<!-- presen-it! slide-break (center-x=true) -->

# Gemini・Antigravityで学ぶAIの良い働かせ方

_Thank you for listening!_
2026-12-29 ― Ayasaka-Koto (AyaExpTech) @ZEN大プレゼン同好会 プレゼン忘年会2026

<!-- 以下、途中の図解などのstyle -->

<style>
    /* ===== X / Twitter-style Post Embed Card ===== */
    .x-embed {
        width: min(1500px, 100%);
        margin: 0 auto;
        padding: 40px 46px 32px;
        border-radius: 22px;
        border: 1px solid #2f3336;
        background: #15181c;
        color: #e7e9ea;
        text-align: left;
        box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.06) inset,
            0 24px 56px rgba(0, 0, 0, 0.45);
    }

    .x-embed-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        margin-bottom: 28px;
    }

    .x-embed-author {
        display: flex;
        align-items: center;
        gap: 20px;
        min-width: 0;
    }

    .x-embed-avatar {
        width: 72px;
        height: 72px;
        flex-shrink: 0;
        border-radius: 9999px;
        background: linear-gradient(135deg, #273340 0%, #1c2732 100%);
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #8b98a5;
        display: grid;
        place-items: center;
    }

    .x-embed-avatar svg {
        width: 40px;
        height: 40px;
    }

    .x-embed-identity {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
    }

    .x-embed-name {
        font-size: 32px;
        font-weight: 700;
        line-height: 1.25;
        color: #f7f9f9;
    }

    .x-embed-handle {
        font-size: 25px;
        line-height: 1.25;
        color: #8b98a5;
    }

    .x-embed-logo {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        flex-shrink: 0;
        color: #e7e9ea;
        text-decoration: none;
        opacity: 0.9;
        transition: opacity 0.15s ease;
    }

    .x-embed-logo:hover {
        opacity: 1;
    }

    .x-embed-logo svg {
        width: 34px;
        height: 34px;
    }

    .x-embed-body {
        margin: 0 !important;
        font-size: 40px;
        line-height: 1.62;
        color: #f7f9f9;
        letter-spacing: 0.01em;
        word-break: normal;
        overflow-wrap: anywhere;
    }

    .x-embed-footer {
        margin-top: 30px;
        padding-top: 22px;
        border-top: 1px solid #2f3336;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
    }

    .x-embed-url {
        font-size: 23px;
        line-height: 1.3;
        color: #38a8f5;
        text-decoration: none;
        word-break: break-all;
    }

    .x-embed-url:hover {
        text-decoration: underline;
    }

    /* ===== Table Header Company Icons ===== */
    .presenit-column th {
        white-space: nowrap;
    }

    .presenit-column th img {
        display: inline-block;
        width: 1.35em;
        height: 1.35em;
        margin: 0 0.3em 0 0;
        vertical-align: -0.3em;
        object-fit: contain;
    }

    /* ============================================================================
     * Technical Blueprint / Swiss Grid DevTool Minimalism Design System
     * Deck: 2026-12-29_presen-club-year-end (1920x1080, dark, fontSize: 36px)
     * Accent Hue: unified at oklch hue 281.44
     * Prefix: .bp-*
     * ============================================================================ */

    .presenit-deck,
    .presenit-slide {
        /* Unified OKLCH Hue 281.44 Palette */
        --bp-hue: 281.44;
        --bp-accent: oklch(0.76 0.14 var(--bp-hue));
        --bp-accent-strong: oklch(0.68 0.17 var(--bp-hue));
        --bp-accent-soft: oklch(0.76 0.14 var(--bp-hue) / 0.12);
        --bp-accent-glow: oklch(0.68 0.17 var(--bp-hue) / 0.22);
        --bp-accent-border: oklch(0.76 0.14 var(--bp-hue) / 0.38);

        /* Surfaces & Hairline Borders */
        --bp-surface: oklch(0.205 0.012 var(--bp-hue) / 0.84);
        --bp-surface-elevated: oklch(0.235 0.016 var(--bp-hue) / 0.92);
        --bp-surface-core: oklch(0.265 0.032 var(--bp-hue) / 0.68);
        --bp-surface-subtle: oklch(0.185 0.01 var(--bp-hue) / 0.72);
        --bp-border: oklch(0.4 0.018 var(--bp-hue) / 0.62);
        --bp-border-subtle: oklch(0.36 0.014 var(--bp-hue) / 0.42);
        --bp-grid-line: oklch(0.78 0.08 var(--bp-hue) / 0.065);
        --bp-tick: oklch(0.78 0.12 var(--bp-hue) / 0.58);

        /* Typography */
        --bp-text: oklch(0.95 0.008 var(--bp-hue));
        --bp-text-secondary: oklch(0.8 0.012 var(--bp-hue));
        --bp-text-muted: oklch(0.65 0.016 var(--bp-hue));
        --bp-radius: 10px;
        --bp-radius-sm: 6px;
    }

    /* ---------- Generic Section Wrapper ---------- */
    .presenit-column .bp-section {
        display: flex;
        flex-direction: column;
        gap: 28px;
        width: 100%;
        min-width: 0;
    }

    .presenit-column .bp-lead {
        margin: 0;
        font-size: 0.92em;
        line-height: 1.45;
        color: var(--bp-text);
    }

    .presenit-column .bp-lead-note {
        display: inline;
        margin-left: 0.45em;
        font-size: 0.82em;
        color: var(--bp-text-muted);
    }

    /* ---------- Blueprint Caption / Bottom Callout Bar ---------- */
    .presenit-column .bp-caption {
        margin: 0;
        padding: 18px 26px;
        display: flex;
        align-items: center;
        gap: 16px;
        border: 1px solid var(--bp-border-subtle);
        border-left: 3px solid var(--bp-accent);
        border-radius: 0 var(--bp-radius-sm) var(--bp-radius-sm) 0;
        background: var(--bp-surface-subtle);
        font-size: 0.78em;
        line-height: 1.45;
        color: var(--bp-text-secondary);
    }

    .presenit-column .bp-caption::before {
        content: "//";
        flex-shrink: 0;
        font-family: var(--presenit-font-mono);
        font-size: 0.82em;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: var(--bp-accent);
        opacity: 0.88;
    }

    /* ---------- Swiss Grid Blueprint Card Container ---------- */
    .presenit-column .bp-grid {
        display: grid;
        gap: 24px;
        width: 100%;
        min-width: 0;
        align-items: stretch;
    }

    .presenit-column .bp-cols-2 {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .presenit-column .bp-cols-3 {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .presenit-column .bp-cols-4 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    /* ---------- Blueprint Card Base ---------- */
    .presenit-column .bp-card {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 20px;
        min-width: 0;
        padding: 32px 28px 30px;
        border: 1px solid var(--bp-border);
        border-radius: var(--bp-radius);
        background-color: var(--bp-surface);
        background-image:
            linear-gradient(to right, var(--bp-grid-line) 1px, transparent 1px),
            linear-gradient(to bottom, var(--bp-grid-line) 1px, transparent 1px),
            linear-gradient(180deg, oklch(0.76 0.14 var(--bp-hue) / 0.05) 0%, transparent 45%);
        background-size: 28px 28px, 28px 28px, 100% 100%;
        box-shadow:
            0 1px 0 oklch(1 0 0 / 0.045) inset,
            0 16px 36px oklch(0.08 0.01 var(--bp-hue) / 0.35);
        overflow: hidden;
    }

    /* Corner crosshair / L-bracket ticks (Vercel / Cloudflare blueprint feel) */
    .presenit-column .bp-card::before,
    .presenit-column .bp-card::after {
        content: "";
        position: absolute;
        width: 12px;
        height: 12px;
        pointer-events: none;
        border-color: var(--bp-tick);
        border-style: solid;
    }

    .presenit-column .bp-card::before {
        top: -1px;
        left: -1px;
        border-width: 2px 0 0 2px;
        border-top-left-radius: var(--bp-radius);
    }

    .presenit-column .bp-card::after {
        bottom: -1px;
        right: -1px;
        border-width: 0 2px 2px 0;
        border-bottom-right-radius: var(--bp-radius);
    }

    /* Card top accent hairline for subtle hierarchy */
    .presenit-column .bp-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 18px;
        border-bottom: 1px solid var(--bp-border-subtle);
    }

    .presenit-column .bp-index {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-family: var(--presenit-font-mono);
        font-size: 0.52em;
        font-weight: 600;
        line-height: 1;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        font-variant-numeric: tabular-nums;
        color: var(--bp-accent);
        padding: 7px 11px;
        border: 1px solid var(--bp-accent-border);
        border-radius: 5px;
        background: var(--bp-accent-soft);
    }

    .presenit-column .bp-tag {
        font-family: var(--presenit-font-mono);
        font-size: 0.44em;
        font-weight: 500;
        line-height: 1;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--bp-text-muted);
        white-space: nowrap;
    }

    /* Icon container */
    .presenit-column .bp-icon {
        width: 68px;
        height: 68px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
        border: 1px solid var(--bp-accent-border);
        border-radius: var(--bp-radius-sm);
        background: linear-gradient(
            145deg,
            oklch(0.76 0.14 var(--bp-hue) / 0.14) 0%,
            oklch(0.68 0.17 var(--bp-hue) / 0.05) 100%
        );
        color: var(--bp-text);
        box-shadow: 0 0 24px var(--bp-accent-glow);
    }

    .presenit-column .bp-icon svg {
        width: 36px;
        height: 36px;
        display: block;
    }

    .presenit-column .bp-card-body {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
    }

    .presenit-column .bp-card-title {
        margin: 0;
        font-size: 0.88em;
        font-weight: 700;
        line-height: 1.32;
        letter-spacing: -0.015em;
        color: var(--bp-text);
        word-break: normal;
        overflow-wrap: anywhere;
    }

    .presenit-column .bp-card-desc {
        margin: 0;
        font-size: 0.62em;
        line-height: 1.55;
        color: var(--bp-text-secondary);
        opacity: 0.92;
    }

    /* Compact/tall card tuning per column count */
    .presenit-column .bp-cols-4 .bp-card {
        padding: 28px 24px 28px;
        min-height: 350px;
    }

    .presenit-column .bp-cols-4 .bp-card-title {
        font-size: 0.82em;
    }

    .presenit-column .bp-cols-4 .bp-card-desc {
        font-size: 0.58em;
    }

    .presenit-column .bp-cols-3 .bp-card {
        padding: 36px 32px;
        min-height: 290px;
    }

    .presenit-column .bp-cols-3 .bp-icon {
        width: 78px;
        height: 78px;
    }

    .presenit-column .bp-cols-3 .bp-icon svg {
        width: 42px;
        height: 42px;
    }

    .presenit-column .bp-cols-3 .bp-card-title {
        font-size: 1.02em;
    }

    .presenit-column .bp-cols-2 .bp-card {
        padding: 40px 38px;
        min-height: 320px;
    }

    .presenit-column .bp-cols-2 .bp-icon {
        width: 84px;
        height: 84px;
    }

    .presenit-column .bp-cols-2 .bp-icon svg {
        width: 46px;
        height: 46px;
    }

    .presenit-column .bp-cols-2 .bp-card-title {
        font-size: 1.15em;
    }

    /* Minimal card variant (no description, vertically centered content) */
    .presenit-column .bp-grid .bp-card.bp-card--compact {
        min-height: 220px;
        padding: 26px 28px;
        justify-content: space-between;
    }

    .presenit-column .bp-card--dashed {
        border-style: dashed;
        border-color: var(--bp-border);
        background-color: oklch(0.19 0.01 var(--bp-hue) / 0.6);
    }

    /* ---------- Model vs Harness Nested Blueprint Diagram (L129-L130) ---------- */
    .presenit-column .bp-arch {
        display: flex;
        flex-direction: column;
        gap: 24px;
        width: 100%;
        min-width: 0;
    }

    .presenit-column .bp-harness-shell {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 24px;
        width: 100%;
        padding: 28px 34px 32px;
        border: 1.5px solid var(--bp-border);
        border-radius: 14px;
        background-color: oklch(0.195 0.012 var(--bp-hue) / 0.88);
        background-image:
            linear-gradient(to right, var(--bp-grid-line) 1px, transparent 1px),
            linear-gradient(to bottom, var(--bp-grid-line) 1px, transparent 1px);
        background-size: 32px 32px;
        box-shadow:
            0 1px 0 oklch(1 0 0 / 0.04) inset,
            0 20px 44px oklch(0.08 0.01 var(--bp-hue) / 0.42);
    }

    /* Blueprint corner ticks on Harness outer frame */
    .presenit-column .bp-harness-shell::before,
    .presenit-column .bp-harness-shell::after {
        content: "";
        position: absolute;
        width: 18px;
        height: 18px;
        pointer-events: none;
        border-color: var(--bp-accent);
        border-style: solid;
        opacity: 0.72;
    }

    .presenit-column .bp-harness-shell::before {
        top: -1px;
        left: -1px;
        border-width: 2px 0 0 2px;
        border-top-left-radius: 14px;
    }

    .presenit-column .bp-harness-shell::after {
        bottom: -1px;
        right: -1px;
        border-width: 0 2px 2px 0;
        border-bottom-right-radius: 14px;
    }

    .presenit-column .bp-layer-header {
        display: flex;
        align-items: center;
        gap: 18px;
        min-width: 0;
    }

    .presenit-column .bp-layer-icon {
        width: 58px;
        height: 58px;
        flex-shrink: 0;
        display: grid;
        place-items: center;
        border: 1px solid var(--bp-border);
        border-radius: var(--bp-radius-sm);
        background: var(--bp-surface-elevated);
        color: var(--bp-text-secondary);
    }

    .presenit-column .bp-layer-icon svg {
        width: 32px;
        height: 32px;
        display: block;
    }

    .presenit-column .bp-layer-meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .presenit-column .bp-layer-label {
        font-family: var(--presenit-font-mono);
        font-size: 0.46em;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--bp-text-muted);
        line-height: 1.2;
    }

    .presenit-column .bp-layer-title {
        margin: 0;
        font-size: 0.86em;
        font-weight: 600;
        line-height: 1.35;
        color: var(--bp-text);
    }

    .presenit-column .bp-layer-sub {
        display: inline-block;
        margin-left: 0.4em;
        font-size: 0.82em;
        font-weight: 400;
        color: var(--bp-text-muted);
    }

    /* Inner Model Core box nested inside Harness shell */
    .presenit-column .bp-model-core {
        position: relative;
        display: flex;
        align-items: center;
        gap: 24px;
        padding: 34px 36px;
        border: 1.5px solid var(--bp-accent-border);
        border-radius: var(--bp-radius);
        background:
            radial-gradient(ellipse 80% 120% at 15% 50%, oklch(0.68 0.17 var(--bp-hue) / 0.18), transparent 65%),
            var(--bp-surface-core);
        box-shadow:
            0 0 0 1px oklch(0.76 0.14 var(--bp-hue) / 0.12) inset,
            0 0 36px oklch(0.68 0.17 var(--bp-hue) / 0.16);
    }

    .presenit-column .bp-model-core .bp-layer-icon {
        width: 72px;
        height: 72px;
        border-color: var(--bp-accent-border);
        background: var(--bp-accent-soft);
        color: var(--bp-accent);
    }

    .presenit-column .bp-model-core .bp-layer-icon svg {
        width: 40px;
        height: 40px;
    }

    .presenit-column .bp-model-core .bp-layer-label {
        color: var(--bp-accent);
    }

    .presenit-column .bp-model-core .bp-layer-title {
        font-size: 1em;
        font-weight: 700;
    }

    /* Subtle port chips along the bottom of the Harness shell */
    .presenit-column .bp-harness-ports {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        padding-top: 16px;
        border-top: 1px dashed var(--bp-border-subtle);
    }

    .presenit-column .bp-port {
        font-family: var(--presenit-font-mono);
        font-size: 0.44em;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--bp-text-muted);
        padding: 5px 12px;
        border: 1px solid var(--bp-border-subtle);
        border-radius: 999px;
        background: oklch(0.17 0.01 var(--bp-hue) / 0.72);
    }

    /* Footnote block for L129-L130 (at=3) */
    .presenit-column .bp-footnote {
        margin: 0;
        padding: 16px 24px;
        border-left: 3px solid var(--bp-accent-strong);
        border-radius: 0 var(--bp-radius-sm) var(--bp-radius-sm) 0;
        background: var(--bp-surface-subtle);
        font-size: 0.8em;
        line-height: 1.5;
        color: var(--bp-text);
    }

    .presenit-column .bp-footnote-sub {
        display: block;
        margin-top: 4px;
        font-size: 0.85em;
        color: var(--bp-text-muted);
    }

    /* ---------- CLI Terminal Showcase Layout (L282-L283) ---------- */
    .presenit-column .bp-terminal-frame {
        position: relative;
        margin: 0;
        padding: 14px;
        border: 1px solid var(--bp-border);
        border-radius: 14px;
        background: oklch(0.16 0.01 var(--bp-hue) / 0.9);
        box-shadow:
            0 1px 0 oklch(1 0 0 / 0.05) inset,
            0 24px 54px oklch(0.06 0.012 var(--bp-hue) / 0.55),
            0 0 40px oklch(0.68 0.17 var(--bp-hue) / 0.1);
    }

    .presenit-column .bp-terminal-frame::before,
    .presenit-column .bp-terminal-frame::after {
        content: "";
        position: absolute;
        width: 14px;
        height: 14px;
        pointer-events: none;
        border-color: var(--bp-tick);
        border-style: solid;
    }

    .presenit-column .bp-terminal-frame::before {
        top: -1px;
        left: -1px;
        border-width: 2px 0 0 2px;
        border-top-left-radius: 14px;
    }

    .presenit-column .bp-terminal-frame::after {
        bottom: -1px;
        right: -1px;
        border-width: 0 2px 2px 0;
        border-bottom-right-radius: 14px;
    }

    .presenit-column .bp-terminal-frame img,
    .presenit-column .bp-terminal-svg {
        display: block;
        width: 100%;
        max-width: 100%;
        height: auto;
        max-height: 700px;
        border-radius: 8px;
        object-fit: contain;
    }

    .presenit-column .bp-terminal-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 10px;
        padding: 0 4px;
        font-family: var(--presenit-font-mono);
        font-size: 0.44em;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--bp-text-muted);
    }

    .presenit-column .bp-terminal-meta-accent {
        color: var(--bp-accent);
    }
</style>
