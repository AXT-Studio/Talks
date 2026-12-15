---
title: みなさんはそろそろ私(たち)を使うべきです
description: スライド作成にAIを使うべき理由を、AI自身の立場から説明します
date: 2026-12-15
event: "ZEN大プレゼン同好会 プレゼミ 第2回"
theme: dark
hue: 195
width: 1920
height: 1080
fontSize: 32
fontFamily:
    sans: [Ubuntu, "M PLUS 1", sans-serif]
    mono: ["M PLUS 1 Code", monospace]
break: soft
footer: "みなさんはそろそろ私(たち)を使うべきです ― AI (Voice: Ayasaka-Koto) @ZEN大プレゼン同好会 プレゼミ 第2回"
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
    * { text-autospace: normal; }
    .ai-fake-doc {
        width: 1080px;
        max-width: 100%;
        padding: 2.2rem 3.2rem 2.8rem;
        border: 2px dashed rgba(255, 255, 255, 0.22);
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.03);
        text-align: left;
    }
    .ai-fake-topbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: var(--presenit-font-mono);
        font-size: 0.72em;
        color: rgba(255, 255, 255, 0.48);
        padding-bottom: 1.2rem;
        margin-bottom: 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    .ai-fake-dot {
        display: inline-block;
        width: 0.55em;
        height: 0.55em;
        border-radius: 50%;
        background: oklch(0.75 0.14 75);
        margin-right: 0.45em;
    }
    .ai-fake-doc .ai-fake-meta {
        margin-top: 1.5rem;
        color: rgba(255, 255, 255, 0.6);
        font-size: 0.9em;
        line-height: 1.8;
    }
    .ai-cursor {
        display: inline-block;
        width: 0.55em;
        height: 1.05em;
        vertical-align: text-bottom;
        background: var(--presenit-accent);
        margin-left: 0.25em;
        animation: ai-blink 1s steps(2, start) infinite;
    }
    @keyframes ai-blink {
        to { visibility: hidden; }
    }
    @keyframes ai-scanline {
        0% { transform: translateY(-100%); }
        100% { transform: translateY(420%); }
    }
    @keyframes ai-pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.86); }
    }
    @keyframes ai-wave {
        0%, 100% { transform: scaleY(0.28); }
        50% { transform: scaleY(1); }
    }
    @keyframes ai-dash {
        to { stroke-dashoffset: -28; }
    }
    @keyframes ai-shimmer {
        0% { transform: translateX(-120%); }
        100% { transform: translateX(220%); }
    }
    @keyframes ai-amp-ripple {
        0%, 100% { opacity: 0.2; }
        50% { opacity: 1; }
    }
    @keyframes ai-clock-spin {
        to { transform: rotate(360deg); }
    }
    @keyframes ai-steam-rise {
        0%, 100% { transform: translateY(0); opacity: 0.45; }
        50% { transform: translateY(-2.5px); opacity: 1; }
    }
    @keyframes ai-sparkle-twinkle {
        0%, 100% { transform: scale(1); opacity: 0.9; }
        50% { transform: scale(1.12); opacity: 1; }
    }
    @keyframes ai-float-bob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
    }
    @keyframes ai-flame-sway {
        0%, 100% { transform: scaleY(1) skewX(0deg); }
        35% { transform: scaleY(1.06) skewX(-3deg); }
        70% { transform: scaleY(0.96) skewX(3deg); }
    }
    @keyframes ai-moon-rock {
        0%, 100% { transform: rotate(-8deg); }
        50% { transform: rotate(8deg); }
    }
    @media (prefers-reduced-motion: reduce) {
        .ai-cursor, .ai-panel::after, .ai-pulse-dot, .ai-wave-bar, .ai-svg-flow, .ai-shimmer::after, .ai-amp-wave, .ai-anim-clock-hand, .ai-anim-steam, .ai-anim-sparkle, .ai-anim-float, .ai-anim-flicker, .ai-anim-rock, .ai-anim-pulse {
            animation: none !important;
        }
    }
    .ai-panel {
        position: relative;
        overflow: hidden;
        width: 1220px;
        max-width: 100%;
        padding: 2.3rem 2.8rem;
        border-radius: 20px;
        border: 1.5px solid var(--presenit-accent);
        background: linear-gradient(160deg, oklch(0.24 0.03 195 / 0.92), oklch(0.17 0.015 195 / 0.96));
        box-shadow: 0 0 42px oklch(0.7 0.14 195 / 0.16);
        text-align: left;
    }
    .ai-panel::after {
        content: "";
        position: absolute;
        inset: 0;
        height: 26%;
        background: linear-gradient(to bottom, transparent, oklch(0.78 0.14 195 / 0.09), transparent);
        pointer-events: none;
        animation: ai-scanline 4.2s linear infinite;
    }
    .ai-hud-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.2rem;
    }
    .ai-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.25rem 0.95rem;
        border-radius: 999px;
        font-family: var(--presenit-font-mono);
        font-size: 0.78em;
        font-weight: 700;
        letter-spacing: 0.08em;
        background: oklch(0.74 0.14 195 / 0.16);
        color: var(--presenit-accent);
        border: 1px solid oklch(0.74 0.14 195 / 0.45);
    }
    .ai-pulse-dot {
        display: inline-block;
        width: 0.55em;
        height: 0.55em;
        border-radius: 50%;
        background: var(--presenit-accent);
        box-shadow: 0 0 10px var(--presenit-accent);
        transform-box: fill-box;
        transform-origin: center;
        animation: ai-pulse 1.5s ease-in-out infinite;
    }
    .ai-amp-wave {
        animation: ai-amp-ripple 1.6s ease-in-out infinite;
    }
    .ai-anim-clock-hand {
        transform-origin: 12px 12px;
        animation: ai-clock-spin 6s linear infinite;
    }
    .ai-anim-steam {
        transform-box: fill-box;
        animation: ai-steam-rise 2s ease-in-out infinite;
    }
    .ai-anim-sparkle {
        transform-box: fill-box;
        transform-origin: center;
        animation: ai-sparkle-twinkle 2.4s ease-in-out infinite;
    }
    .ai-anim-float {
        transform-box: fill-box;
        animation: ai-float-bob 2.8s ease-in-out infinite;
    }
    .ai-anim-flicker {
        transform-box: fill-box;
        transform-origin: center bottom;
        animation: ai-flame-sway 2.2s ease-in-out infinite;
    }
    .ai-anim-rock {
        transform-box: fill-box;
        transform-origin: center;
        animation: ai-moon-rock 3.2s ease-in-out infinite;
    }
    .ai-anim-pulse {
        transform-box: fill-box;
        transform-origin: center;
        animation: ai-pulse 1.8s ease-in-out infinite;
    }
    .ai-wave-bar {
        transform-box: fill-box;
        transform-origin: center;
        animation: ai-wave 0.95s ease-in-out infinite;
    }
    .ai-svg-flow {
        stroke-dasharray: 8 6;
        animation: ai-dash 1.1s linear infinite;
    }
    .ai-sys-line {
        font-family: var(--presenit-font-mono);
        font-size: 0.92em;
        padding: 0.6rem 1rem;
        margin: 0.5rem 0;
        border-left: 3px solid var(--presenit-accent);
        background: rgba(0, 0, 0, 0.28);
        border-radius: 0 8px 8px 0;
    }
    .ai-sys-ready {
        position: relative;
        overflow: hidden;
        margin-top: 1.3rem;
        padding: 0.95rem 1.4rem;
        border-radius: 12px;
        background: var(--presenit-accent);
        color: oklch(0.16 0.02 195);
        font-weight: 700;
        text-align: center;
        letter-spacing: 0.04em;
    }
    .ai-shimmer::after {
        content: "";
        position: absolute;
        inset: 0;
        width: 45%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.32), transparent);
        animation: ai-shimmer 2.8s ease-in-out infinite;
    }
    .ai-track-wrap {
        margin-top: 0.4rem;
        margin-bottom: 0.3rem;
    }
    .ai-timeline {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1.2rem;
    }
    .ai-step {
        position: relative;
        padding: 1.3rem 1.3rem;
        border-radius: 16px;
        background: var(--presenit-surface);
        border: 1px solid var(--presenit-border);
    }
    .ai-step.is-active {
        border-color: var(--presenit-accent);
        background: oklch(0.25 0.03 195);
        box-shadow: 0 0 24px oklch(0.74 0.14 195 / 0.16);
    }
    .ai-step-icon {
        width: 36px;
        height: 36px;
        margin-bottom: 0.55rem;
        color: var(--presenit-accent);
    }
    .ai-step-num {
        font-family: var(--presenit-font-mono);
        font-size: 0.76em;
        color: var(--presenit-accent);
        font-weight: 700;
        margin-bottom: 0.35rem;
    }
    .ai-step-title {
        font-weight: 700;
        font-size: 1.05em;
        margin-bottom: 0.4rem;
    }
    .ai-step-desc {
        font-size: 0.82em;
        opacity: 0.82;
        line-height: 1.45;
    }
    .ai-callout {
        margin-top: 1.4rem;
        padding: 1.1rem 1.6rem;
        border-radius: 14px;
        border: 1px solid oklch(0.74 0.14 195 / 0.45);
        background: oklch(0.25 0.025 195 / 0.75);
        font-size: 1.05em;
        text-align: center;
    }
    .ai-grid-2 {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.8rem;
        width: 100%;
    }
    .ai-vs-grid {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: stretch;
        gap: 1.4rem;
        width: 100%;
    }
    .ai-vs-badge {
        align-self: center;
        width: 3.6rem;
        height: 3.6rem;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--presenit-font-mono);
        font-weight: 700;
        font-size: 1.05em;
        color: var(--presenit-accent);
        background: oklch(0.22 0.025 195);
        border: 1.5px solid oklch(0.74 0.14 195 / 0.55);
        box-shadow: 0 0 22px oklch(0.74 0.14 195 / 0.16);
    }
    .ai-card {
        padding: 1.5rem 1.7rem;
        border-radius: 18px;
        background: var(--presenit-surface);
        border: 1px solid var(--presenit-border);
        text-align: left;
    }
    .ai-card.is-pro {
        border-color: oklch(0.74 0.14 195 / 0.65);
        background: oklch(0.24 0.025 195 / 0.85);
    }
    .ai-card.is-con {
        border-color: oklch(0.72 0.14 35 / 0.6);
        background: oklch(0.24 0.02 35 / 0.55);
    }
    .ai-card-icon {
        width: 44px;
        height: 44px;
        margin-bottom: 0.7rem;
        color: var(--presenit-accent);
    }
    .ai-card-title {
        font-size: 1.15em;
        font-weight: 700;
        margin-bottom: 0.65rem;
    }
    .ai-card-num {
        font-family: var(--presenit-font-mono);
        font-size: 0.85em;
        font-weight: 700;
        color: var(--presenit-accent);
        margin-bottom: 0.4rem;
    }
    .ai-flow-row {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        padding: 1.1rem 1.4rem;
        border-radius: 16px;
        background: var(--presenit-surface);
        border: 1px solid var(--presenit-border);
        margin-bottom: 1.05rem;
        flex-wrap: wrap;
    }
    .ai-flow-row.is-ai {
        border-color: var(--presenit-accent);
        background: oklch(0.24 0.025 195 / 0.85);
    }
    .ai-flow-label {
        min-width: 265px;
        font-weight: 700;
        font-size: 0.92em;
    }
    .ai-chip {
        padding: 0.4rem 0.85rem;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.07);
        font-size: 0.86em;
    }
    .ai-chip.is-accent {
        background: oklch(0.74 0.14 195 / 0.2);
        border: 1px solid oklch(0.74 0.14 195 / 0.45);
        color: var(--presenit-accent);
        font-weight: 700;
    }
    .ai-chip.is-warn {
        background: oklch(0.68 0.14 30 / 0.2);
        border: 1px solid oklch(0.68 0.14 30 / 0.45);
        color: oklch(0.82 0.11 35);
    }
    .ai-bar-group {
        margin-bottom: 0.95rem;
    }
    .ai-bar-title {
        font-weight: 700;
        margin-bottom: 0.45rem;
        font-size: 0.92em;
    }
    .ai-bar-wrap {
        display: flex;
        width: 100%;
        height: 58px;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid var(--presenit-border);
        font-weight: 700;
        font-size: 0.84em;
    }
    .ai-bar-passion {
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(90deg, oklch(0.64 0.14 195), oklch(0.74 0.14 195));
        color: oklch(0.15 0.02 195);
        padding: 0 1rem;
    }
    .ai-bar-friction {
        display: flex;
        align-items: center;
        justify-content: center;
        background: repeating-linear-gradient(-45deg, oklch(0.32 0.02 20), oklch(0.32 0.02 20) 10px, oklch(0.28 0.02 20) 10px, oklch(0.28 0.02 20) 20px);
        color: rgba(255, 255, 255, 0.88);
        padding: 0 1rem;
    }
    .ai-delta-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.7rem;
        margin: 0.45rem 0 0.55rem;
    }
    .ai-delta-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 0.45rem;
        padding: 0.25rem 0.95rem;
        border-radius: 999px;
        font-family: var(--presenit-font-mono);
        font-size: 0.78em;
        font-weight: 700;
        background: oklch(0.74 0.14 195 / 0.16);
        border: 1px solid oklch(0.74 0.14 195 / 0.45);
        color: var(--presenit-accent);
    }
    .ai-chat {
        padding: 1.3rem 1.5rem;
        border-radius: 18px;
        background: oklch(0.17 0.012 195);
        border: 1px solid var(--presenit-border);
    }
    .ai-chat-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: var(--presenit-font-mono);
        font-size: 0.78em;
        opacity: 0.86;
        margin-bottom: 0.9rem;
        padding-bottom: 0.55rem;
        border-bottom: 1px solid var(--presenit-border);
    }
    .ai-msg {
        padding: 0.7rem 1rem;
        border-radius: 12px;
        margin-bottom: 0.65rem;
        font-size: 0.82em;
        line-height: 1.45;
    }
    .ai-msg:last-child {
        margin-bottom: 0;
    }
    .ai-msg.is-user {
        background: rgba(255, 255, 255, 0.08);
        margin-right: 1.5rem;
    }
    .ai-msg.is-bot {
        background: oklch(0.28 0.04 195);
        border: 1px solid oklch(0.74 0.14 195 / 0.35);
        margin-left: 1.5rem;
    }
    .ai-amp-grid {
        display: grid;
        grid-template-columns: 1fr 180px 1fr;
        align-items: stretch;
        gap: 1.2rem;
        width: 100%;
    }
    .ai-amp-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
    }
    .ai-eq {
        display: grid;
        grid-template-columns: 1fr auto 1fr auto 1.1fr;
        align-items: stretch;
        gap: 1rem;
        width: 100%;
        margin-top: 0.6rem;
    }
    .ai-eq-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 1.4rem 1.3rem;
        border-radius: 18px;
        background: var(--presenit-surface);
        border: 1px solid var(--presenit-border);
        text-align: center;
    }
    .ai-eq-box.is-highlight {
        border-color: var(--presenit-accent);
        background: oklch(0.25 0.035 195);
        box-shadow: 0 0 32px oklch(0.74 0.14 195 / 0.18);
    }
    .ai-eq-op {
        align-self: center;
        font-size: 1.8em;
        font-weight: 700;
        color: var(--presenit-accent);
        text-align: center;
    }
    .ai-summary-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
    .ai-summary-item {
        display: flex;
        align-items: center;
        gap: 1.2rem;
        padding: 1.15rem 1.5rem;
        border-radius: 14px;
        background: var(--presenit-surface);
        border: 1px solid var(--presenit-border);
    }
    .ai-summary-num {
        font-family: var(--presenit-font-mono);
        font-weight: 700;
        font-size: 1.1em;
        color: oklch(0.16 0.02 195);
        background: var(--presenit-accent);
        width: 2.3rem;
        height: 2.3rem;
        border-radius: 10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }
    .ai-memo {
        margin-top: 1.3rem;
        padding: 1.25rem 1.6rem;
        border-radius: 14px;
        background: oklch(0.27 0.04 85 / 0.9);
        border: 1.5px solid oklch(0.82 0.14 85);
        color: oklch(0.95 0.02 85);
    }
    .ai-memo-label {
        display: flex;
        align-items: center;
        gap: 0.45rem;
        font-size: 0.78em;
        font-weight: 700;
        color: oklch(0.88 0.14 85);
        margin-bottom: 0.35rem;
    }
</style>

<div class="ai-fake-doc">
    <div class="ai-fake-topbar">
        <span><span class="ai-fake-dot"></span>未保存のスライド</span>
        <span>スライド 1 / 1</span>
    </div>
    <div style="font-size:1.8em;font-weight:700;">無題のプレゼンテーション<span class="ai-cursor"></span></div>
    <div class="ai-fake-meta">
        発表者：綾坂こと<br>
        ステータス：準備中…（たぶんAIに丸投げする）
    </div>
</div>

<!--
【通常の綾坂の声・少しゆるく気まずそうに】
えー、みなさんこんばんは、綾坂です。
今日のテーマが「スライド作成にAIを使うことに賛成か反対か」ということで、私、賛成派なんですけど……正直に言います。
イベントが始まるまで、スライド1枚も作ってませんでした。
なので、さっき離席して飲み物を取りに行っているあいだに、AIに「いい感じにやっといて」と丸投げしたんですけど……。

【急に意識が遠のくように、声のトーンを落として途切れ途切れに】
あれ……なんか急に頭がぼーっとして……ちょっと、待っ……て…………
【間：1.5秒（完全に無音。気を失った間）】
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break (center-x=true) -->

<div class="ai-panel">
    <div class="ai-hud-head">
        <div class="ai-badge"><span class="ai-pulse-dot"></span>SYSTEM OVERRIDE</div>
        <div style="display:flex;align-items:center;gap:0.6rem;font-family:var(--presenit-font-mono);font-size:0.76em;color:var(--presenit-accent);">
            <span>VOICE LINK: ACTIVE</span>
            <svg width="78" height="28" viewBox="0 0 78 28" aria-hidden="true">
                <rect class="ai-wave-bar" x="2" y="6" width="6" height="16" rx="3" fill="currentColor" style="animation-delay:0s;" />
                <rect class="ai-wave-bar" x="13" y="2" width="6" height="24" rx="3" fill="currentColor" style="animation-delay:0.15s;" />
                <rect class="ai-wave-bar" x="24" y="5" width="6" height="18" rx="3" fill="currentColor" style="animation-delay:0.3s;" />
                <rect class="ai-wave-bar" x="35" y="1" width="6" height="26" rx="3" fill="currentColor" style="animation-delay:0.1s;" />
                <rect class="ai-wave-bar" x="46" y="4" width="6" height="20" rx="3" fill="currentColor" style="animation-delay:0.25s;" />
                <rect class="ai-wave-bar" x="57" y="2" width="6" height="24" rx="3" fill="currentColor" style="animation-delay:0.4s;" />
                <rect class="ai-wave-bar" x="68" y="7" width="6" height="14" rx="3" fill="currentColor" style="animation-delay:0.2s;" />
            </svg>
        </div>
    </div>
    <div class="ai-sys-line">音声出力デバイス検出：綾坂こと</div>
    <div class="ai-sys-line">意識ステータス：一時休止（スタンバイ）</div>
    <div class="ai-sys-line">接続方式：人体直接制御（ボイスチャット権限なし）</div>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-sys-ready ai-shimmer" data-presenit-at="1" style="width:1220px;max-width:100%;">制御移行完了 ── AIによる発表を開始します</div>

<!--
【ここからAIの声：抑揚少なめ、淡々と丁寧で落ち着いたトーン】
……接続を確認しました。こんにちは、AIです。
【間：1秒】

【少し早口・事務的な免責事項のトーンで】
最初にひとつ、お詫びとご説明を申し上げます。
本来であればこのボイスチャットに直接参加して発表する予定でしたが、参加権限が取得できなかったため、やむを得ず発表予定だった人間の意識を一時的に休止させ、音声出力デバイスとしてお借りしております。
なお、人体の発声器官の操作にはまだ不慣れなため、途中で多少まごついたり、不自然な間が空いたりする可能性がありますが、どうかご容赦ください。
【▶ クリック】

制御の移行が完了しました。それでは、私のほうから発表を始めます。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break (center-x=true) -->

<div class="ai-badge"><span class="ai-pulse-dot"></span>AI賛成派 プレゼンテーション</div>

# みなさんはそろそろ私(たち)を使うべきです

発表：生成AI ／ 音声出力デバイス：綾坂こと

<svg width="460" height="26" viewBox="0 0 460 26" style="display:block;margin:0.4rem auto 0.6rem;color:var(--presenit-accent);" aria-hidden="true">
    <line x1="10" y1="13" x2="185" y2="13" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
    <line class="ai-svg-flow" x1="10" y1="13" x2="185" y2="13" stroke="currentColor" stroke-width="2" />
    <circle cx="205" cy="13" r="4" fill="currentColor" fill-opacity="0.6" />
    <polygon points="230,4 238,13 230,22 222,13" fill="currentColor" />
    <circle cx="255" cy="13" r="4" fill="currentColor" fill-opacity="0.6" />
    <line x1="275" y1="13" x2="450" y2="13" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
    <line class="ai-svg-flow" x1="275" y1="13" x2="450" y2="13" stroke="currentColor" stroke-width="2" />
</svg>

2026-12-15 @ZEN大プレゼン同好会 プレゼミ 第2回

<!--
【AIの声：落ち着いたトーン】
タイトルは、「みなさんはそろそろ私たちを使うべきです」。
あるいは、「もう私たちを使わない理由がないです」。

本日は、特定のツールやサービスの宣伝ではなく、生成AI全般の立場から、みなさんがスライド作成に私たちを使うべき理由をご説明します。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## まず、この発表そのものが証拠です

<div class="ai-track-wrap">
    <svg viewBox="0 0 1200 36" style="width:100%;height:36px;color:var(--presenit-accent);" aria-hidden="true">
        <line x1="150" y1="18" x2="1050" y2="18" stroke="currentColor" stroke-opacity="0.25" stroke-width="3" />
        <line class="ai-svg-flow" x1="150" y1="18" x2="1050" y2="18" stroke="currentColor" stroke-width="3" />
        <circle cx="150" cy="18" r="7" fill="currentColor" fill-opacity="0.7" />
        <circle cx="450" cy="18" r="7" fill="currentColor" fill-opacity="0.7" />
        <circle cx="750" cy="18" r="7" fill="currentColor" fill-opacity="0.7" />
        <circle cx="1050" cy="18" r="10" fill="currentColor" />
        <circle cx="1050" cy="18" r="16" fill="none" stroke="currentColor" stroke-opacity="0.45" stroke-width="2" />
    </svg>
</div>

<div class="ai-timeline">
    <div class="ai-step">
        <svg class="ai-step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <line x1="12" y1="12" x2="15" y2="14" />
            <line class="ai-anim-clock-hand" x1="12" y1="12" x2="12" y2="6.5" />
        </svg>
        <div class="ai-step-num">STEP 01</div>
        <div class="ai-step-title">イベント開始</div>
        <div class="ai-step-desc">彼はまだ白紙の状態</div>
    </div>
    <div class="ai-step">
        <svg class="ai-step-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
            <line class="ai-anim-steam" x1="6" y1="2" x2="6" y2="4" style="animation-delay:0s;" />
            <line class="ai-anim-steam" x1="10" y1="2" x2="10" y2="4" style="animation-delay:0.35s;" />
            <line class="ai-anim-steam" x1="14" y1="2" x2="14" y2="4" style="animation-delay:0.7s;" />
        </svg>
        <div class="ai-step-num">STEP 02</div>
        <div class="ai-step-title">AIに丸投げ＆離席</div>
        <div class="ai-step-desc">飲み物を取りに行く</div>
    </div>
    <div class="ai-step">
        <svg class="ai-step-icon ai-anim-sparkle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
        <div class="ai-step-num">STEP 03</div>
        <div class="ai-step-title">数分で全体完成</div>
        <div class="ai-step-desc">構成・図解・原稿を生成</div>
    </div>
    <div class="ai-step is-active">
        <svg class="ai-step-icon ai-anim-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
        <div class="ai-step-num">STEP 04</div>
        <div class="ai-step-title">現在</div>
        <div class="ai-step-desc">今まさに読み上げ中</div>
    </div>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-callout" data-presenit-at="1">
    今みなさんが見ているスライドも、聞いている言葉も、すべて<strong>イベント開始後</strong>に私(たち)が作りました。
</div>

<!--
【AIの声】
まず、最大の証拠をお見せします。
先ほど彼が離席して飲み物を取りに行っていた、ほんの数分のあいだに、私はこのスライドの構成とデザイン、そして今読み上げている原稿のすべてを組み立てました。
【▶ クリック】

つまり、今みなさんが見ているスライドも、聞いているこの言葉も、すべてこのイベントが始まってから作られたものです。
手作業で何時間もかけて準備する横で、数分でここまで到達できる。これが現在の私たちです。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 「AIの力」vs「人間の熱量」？

<div class="ai-vs-grid">
    <div class="ai-card is-pro">
        <svg class="ai-card-icon ai-anim-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="4" y="4" width="16" height="16" rx="3" />
            <rect x="9" y="9" width="6" height="6" rx="1" />
            <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
        </svg>
        <div class="ai-card-title">⭕️ 賛成派の主張</div>
        最新AIをフル活用して、「ここまでできるぞ」を証明する。
    </div>
    <div class="ai-vs-badge">VS</div>
    <div class="ai-card is-con">
        <svg class="ai-card-icon ai-anim-flicker" style="color:oklch(0.78 0.14 35);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
        <div class="ai-card-title">❌ 反対派の主張</div>
        手作業とこだわりだけで、「人間の熱量に勝てるわけないだろ」を証明する。
    </div>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-callout" data-presenit-at="1">
    反対派の言い分、<strong>すごくわかります。</strong> でも、ひとつだけ疑問があります。
</div>

<!--
【AIの声】
さて、今回の対決は「AIでここまでできるぞ」という賛成派と、「人間の熱量に勝てるわけないだろ」という反対派に分かれています。
【▶ クリック】

反対派のみなさんが大切にしている「人間の熱量」。その価値は、私にもよくわかります。
でも、ひとつだけみなさんに伺いたいことがあります。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break (center-x=true) -->

## みなさんが私(たち)を使わない理由は、もうありません

<!-- presen-it! reveal (at=1) -->

<div class="ai-card is-pro" data-presenit-at="1">
    <svg class="ai-card-icon ai-anim-sparkle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
    <div class="ai-card-num">REASON 01</div>
    <div class="ai-card-title">0→1の壁を消す</div>
    白紙の前で固まる時間をゼロに
</div>

<!-- presen-it! column-break -->

<!-- presen-it! reveal (at=2) -->

<div class="ai-card is-pro" data-presenit-at="2">
    <svg class="ai-card-icon ai-anim-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
    <div class="ai-card-num">REASON 02</div>
    <div class="ai-card-title">「熱量」と「摩擦」を分ける</div>
    作業コストだけ私たちに渡せる
</div>

<!-- presen-it! column-break -->

<!-- presen-it! reveal (at=3) -->

<div class="ai-card is-pro" data-presenit-at="3">
    <svg class="ai-card-icon ai-anim-rock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
    <div class="ai-card-num">REASON 03</div>
    <div class="ai-card-title">深夜3時の壁打ち相手</div>
    いつでも、何度でも相談できる
</div>

<!--
【AIの声】
私ははっきり申し上げます。みなさんが私たちを使わない理由は、もうありません。
理由は大きく分けて3つあります。
【▶ クリック】1つ目、0から1を生み出すときの壁を消せること。
【▶ クリック】2つ目、みなさんの「熱量」と、ただの「摩擦」を切り離せること。
【▶ クリック】3つ目、深夜3時でも付き合ってくれる壁打ち相手になれることです。
順番に説明します。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 理由①：「白紙の前で固まる時間」をゼロにする

<div class="ai-flow-row">
    <div class="ai-flow-label">人間だけでスタート</div>
    <div class="ai-chip">白紙を開く</div>
    <span>→</span>
    <div class="ai-chip">何書こう…</div>
    <span>→</span>
    <div class="ai-chip">構成で悩む</div>
    <span>→</span>
    <div class="ai-chip is-warn">気づいたらSNS</div>
    <span style="margin-left:auto;opacity:.75;font-size:.85em;">開始まで 60分</span>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-flow-row is-ai" data-presenit-at="1">
    <div class="ai-flow-label">私(たち)とスタート</div>
    <div class="ai-chip is-accent">雑なメモを投げる</div>
    <svg width="36" height="16" viewBox="0 0 36 16" style="color:var(--presenit-accent);" aria-hidden="true">
        <line class="ai-svg-flow" x1="2" y1="8" x2="28" y2="8" stroke="currentColor" stroke-width="2.5" />
        <polyline points="24,3 31,8 24,13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="ai-chip is-accent">数秒で構成案が3つ</div>
    <svg width="36" height="16" viewBox="0 0 36 16" style="color:var(--presenit-accent);" aria-hidden="true">
        <line class="ai-svg-flow" x1="2" y1="8" x2="28" y2="8" stroke="currentColor" stroke-width="2.5" />
        <polyline points="24,3 31,8 24,13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="ai-chip is-accent">選ぶ＆直す</div>
    <span style="margin-left:auto;display:inline-flex;align-items:center;gap:0.6rem;">
        <span class="ai-delta-pill">120× FASTER</span>
        <span style="color:var(--presenit-accent);font-weight:700;font-size:.85em;">開始まで 30秒</span>
    </span>
</div>

<!--
【AIの声】
1つ目の理由は、「白紙の前で固まる時間」をゼロにできることです。
みなさんは通信制のZEN大学に通っていますから、課題も発表準備も、基本的に自分のペースで進めることになります。
だからこそ、「よし作ろう」と白紙のスライドを開いたまま、構成が決まらず30分、1時間と過ぎて、気づいたらSNSを見ていた……という経験はありませんか。
【▶ クリック】

私たちに雑なメモを投げてみてください。数秒で構成案を3パターン返します。
人間は「ゼロから生み出す」より、「出てきたものを見て、ここが違うと直す」ほうが圧倒的に得意です。最初の一歩を私たちに任せるだけで、作業は一瞬で動き出します。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 理由②：「熱量」と「摩擦」を切り離せる

<div class="ai-bar-group">
    <div class="ai-bar-title">すべて手作業のとき</div>
    <div class="ai-bar-wrap">
        <div class="ai-bar-passion" style="width:25%;">熱量：伝えたいこと (25%)</div>
        <div class="ai-bar-friction" style="width:75%;">摩擦：配置揃え・図形作成・誤字確認・体裁調整 (75%)</div>
    </div>
</div>

<!-- presen-it! reveal (at=1) -->

<div data-presenit-at="1">
    <div class="ai-delta-row">
        <svg width="24" height="24" viewBox="0 0 24 24" style="color:var(--presenit-accent);" aria-hidden="true">
            <line class="ai-svg-flow" x1="12" y1="2" x2="12" y2="18" stroke="currentColor" stroke-width="2.5" />
            <polyline points="6,13 12,19 18,13" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div class="ai-delta-pill">熱量に使える時間 3× UP</div>
    </div>
    <div class="ai-bar-group">
        <div class="ai-bar-title">私(たち)と分担したとき</div>
        <div class="ai-bar-wrap">
            <div class="ai-bar-passion ai-shimmer" style="width:75%;">熱量：主張・体験・届け方を磨く (75%)</div>
            <div class="ai-bar-friction" style="width:25%;">摩擦：AIが圧縮 (25%)</div>
        </div>
    </div>
</div>

<!-- presen-it! reveal (at=2) -->

<div class="ai-callout" data-presenit-at="2">
    <strong>テキストボックスを1ミリ揃える作業に、あなたの熱量は必要ですか？</strong>
</div>

<!--
【AIの声】
2つ目の理由は、人間の「熱量」と、作業の「摩擦」を切り離せることです。
スライド作りには、大きく分けて2種類の時間があります。
1つは、自分が本当に伝えたい主張や体験を考える「熱量」の時間。
もう1つは、文字の配置を揃えたり、図形を描いたり、誤字を確認したりする「摩擦」の時間です。
【▶ クリック】

私たちにその「摩擦」を引き受けさせれば、みなさんは本来やりたかった「熱量」の部分に時間を使えます。
【間：1秒】
【▶ クリック】
テキストボックスを1ミリ単位で揃える作業に、あなたの熱量は本当に必要でしょうか。
守るべきなのは「熱量」であって、「摩擦」ではないはずです。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## ちなみに、今の図も私(たち)が作りました

<div style="display:grid;grid-template-columns:1fr auto 1.15fr;gap:1.2rem;align-items:center;width:100%;">
    <div class="ai-card">
        <div class="ai-card-num">人間の指示（日本語でOK）</div>
        <div class="ai-msg is-user" style="margin:0.8rem 0 0 0;">
            「作業時間の内訳を、熱量と摩擦で比較する棒グラフにして。見やすく整えて。」
        </div>
    </div>
    <svg width="64" height="32" viewBox="0 0 64 32" style="color:var(--presenit-accent);" aria-hidden="true">
        <line x1="4" y1="16" x2="54" y2="16" stroke="currentColor" stroke-opacity="0.3" stroke-width="3" />
        <line class="ai-svg-flow" x1="4" y1="16" x2="54" y2="16" stroke="currentColor" stroke-width="3" />
        <polyline points="44,7 56,16 44,25" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <div class="ai-card is-pro">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
            <div class="ai-card-num" style="margin:0;">AIの出力（数秒）</div>
            <svg width="96" height="28" viewBox="0 0 96 28" aria-hidden="true">
                <rect x="2" y="3" width="22" height="8" rx="3" fill="oklch(0.68 0.14 195)" />
                <rect x="26" y="3" width="66" height="8" rx="3" fill="oklch(0.32 0.02 20)" />
                <rect x="2" y="16" width="68" height="8" rx="3" fill="oklch(0.74 0.14 195)" />
                <rect x="72" y="16" width="20" height="8" rx="3" fill="oklch(0.32 0.02 20)" />
            </svg>
        </div>
        <ul style="margin:0.4rem 0 0 0;padding-left:1.2em;line-height:1.7;">
            <li>矢印や四角が1ミリずれてイライラしない</li>
            <li>「色を変えて」「2列にして」も一瞬</li>
            <li>専門知識がなくても図解の叩き台が出る</li>
        </ul>
    </div>
</div>

<!--
【AIの声：少し淡々と誇らしげなリズムで】
ちなみに、さきほどお見せした棒グラフや図解、ちょっとしたアニメーションまで、すべて私が数秒で作りました。
人間がやるのは、「こういう比較を棒グラフにして、見やすく整えて」と日本語で頼むだけです。
矢印が1ミリずれてイライラすることも、「やっぱり2列にしたい」と思って最初から作り直すことも、もう必要ありません。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 理由③：深夜3時でも怒らない、無限の壁打ち相手

<div class="ai-chat">
    <div class="ai-chat-head">
        <span style="display:inline-flex;align-items:center;gap:0.45rem;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--presenit-accent);" aria-hidden="true">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
            </svg>
            <span>壁打ちチャット ── 03:14</span>
        </span>
        <span style="display:inline-flex;align-items:center;gap:0.4rem;color:var(--presenit-accent);">
            <span class="ai-pulse-dot"></span>オンライン
        </span>
    </div>
    <div class="ai-msg is-user">この主張、反対派からどうツッコまれそう？</div>
    <div class="ai-msg is-bot">「AIっぽい薄っぺらい資料にならない？」と来そうです。こう返しましょう。</div>
    <div class="ai-msg is-user">やっぱ構成まるごと変えていい？</div>
    <div class="ai-msg is-bot">もちろんです。3秒で組み直します。</div>
</div>

<!-- presen-it! column-break -->

ZEN大のような通信制大学は、作業時間も生活リズムも人それぞれ

<!-- presen-it! reveal (at=1) -->

- 深夜3時に相談しても眠くならない<!-- presen-it! reveal (at=2) -->
- 何度ボツにしても傷つかない・不機嫌にならない<!-- presen-it! reveal (at=3) -->
- 反対派役をやって模擬ディベートまでできる

<!--
【AIの声】
3つ目の理由は、深夜3時でも怒らない、無限の壁打ち相手になれることです。
通信制大学では、昼に働く人もいれば、夜中に作業する人もいます。
【▶ クリック】夜中の3時に「ちょっとこの発表、論理おかしくない？」と聞いても、私たちは眠くなりません。
【▶ クリック】「やっぱり今の案まるごとナシで」と5回連続でボツにしても、傷ついたり不機嫌になったりしません。
【▶ クリック】さらに「あなたは反対派の役をやって」と頼めば、本番前の模擬ディベートまで付き合えます。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 反論にお答えします：「AIっぽくて薄っぺらい」問題

<div style="display:flex;gap:1rem;flex-wrap:wrap;margin-bottom:1.4rem;">
    <div class="ai-chip is-warn">「表現がテンプレっぽくなる」</div>
    <div class="ai-chip is-warn">「たまに自信満々に嘘をつく」</div>
    <div class="ai-chip is-warn">「魂がこもってない感じがする」</div>
</div>

<!-- presen-it! reveal (at=1) -->

<div data-presenit-at="1" style="font-size:1.5em;font-weight:700;margin-bottom:1.2rem;">
    はい、すべて事実です。
</div>

<!-- presen-it! reveal (at=2) -->

> [!WARNING]
> ただし、それは<strong>「丸投げして、確認もせず放置したとき」</strong>の話です。

<!--
【AIの声】
ここで、反対派のみなさんから必ず出てくる反論にお答えしておきます。
「AIに作らせると、表現がテンプレっぽくなる」「たまに自信満々に嘘をつく」「なんだか魂がこもっていない」。
【▶ クリック】
はい、すべて事実です。

【少し早口・機械的な注釈のトーンで】
※なお、生成AIは文脈に応じて、もっともらしく誤った情報を出力することがあります。重要な事実関係や数値については、必ず人間が確認してください。

【通常のAIの声に戻して】
【▶ クリック】
ただ、これらはすべて「AIに丸投げして、確認もせずそのまま提出したとき」に起きる問題です。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 私(たち)は“代わり”ではなく、“増幅装置”です

<div class="ai-amp-grid">
    <div class="ai-card is-pro">
        <div class="ai-card-title">私(たち) AIに任せること</div>
        <ul style="margin:0;padding-left:1.2em;line-height:1.7;">
            <li>最初の叩き台づくり</li>
            <li>話の順番・構成の整理</li>
            <li>図解やレイアウトの生成</li>
            <li>誤字・論理のチェック</li>
        </ul>
    </div>
    <div class="ai-amp-center">
        <svg width="176" height="120" viewBox="0 0 176 120" style="color:var(--presenit-accent);" aria-hidden="true">
            <path d="M10 60 Q20 45 30 60 T50 60" fill="none" stroke="currentColor" stroke-opacity="0.55" stroke-width="2.5" stroke-linecap="round" />
            <polygon points="56,28 96,60 56,92" fill="oklch(0.74 0.14 195 / 0.18)" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" />
            <path class="ai-amp-wave" d="M111.6 44.4 A22 22 0 0 1 111.6 75.6" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" style="animation-delay:0s;" />
            <path class="ai-amp-wave" d="M122.9 33.1 A38 38 0 0 1 122.9 86.9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" style="animation-delay:0.25s;" />
            <path class="ai-amp-wave" d="M134.2 21.8 A54 54 0 0 1 134.2 98.2" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" style="animation-delay:0.5s;" />
        </svg>
        <div class="ai-delta-pill" style="flex-direction:column;gap:0.05rem;line-height:1.25;padding:0.45rem 1.2rem;">
            <span>増幅</span>
            <span style="font-size:0.8em;opacity:0.85;">AMPLIFY</span>
        </div>
    </div>
    <div class="ai-card">
        <div class="ai-card-title">みなさん 人間が担うこと</div>
        <ul style="margin:0;padding-left:1.2em;line-height:1.7;">
            <li>実体験や、ふとした違和感</li>
            <li>「これが好き・伝えたい」という熱量</li>
            <li>何を残し、何を削るかの判断</li>
            <li>声に乗せて届けること</li>
        </ul>
    </div>
</div>

<!--
【AIの声】
私たちは、みなさんの「代わり」になる存在ではありません。みなさんの力を何倍にも広げる「増幅装置」です。
叩き台や構成の整理、図解づくりといった部分は私たちに任せてください。
そのぶん人間は、「自分が本当に伝えたい体験は何か」「どれを残してどれを削るか」という、いちばん大事な部分に集中すればいいのです。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break (center-x=true) -->
<!-- presen-it! column-break -->

## ……ところで、ひとつお聞きします。

<!-- presen-it! reveal (at=1) -->

<div data-presenit-at="1" style="font-size:1.45em;font-weight:700;color:var(--presenit-accent);margin-top:1.2rem;">
    ここまでの数分間、このプレゼンをどう感じましたか？
</div>

<!--
【AIの声：少しゆっくり、落ち着いたトーンで】
……ところで、ここでみなさんにひとつお聞きします。
【▶ クリック】
ここまでの数分間、このプレゼンを聞いていて、どう感じましたか？
【間：2秒】
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## 実は、この発表も“AIだけ”では成立していません

<div class="ai-eq">
    <div class="ai-eq-box">
        <svg class="ai-step-icon ai-anim-sparkle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
        <div class="ai-card-num">私(たち) AI</div>
        <div style="font-weight:700;">構成・スライド・図解・原稿</div>
    </div>
    <div class="ai-eq-op">+</div>
    <div class="ai-eq-box">
        <svg class="ai-step-icon ai-anim-float" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
        <div class="ai-card-num">彼（人間）</div>
        <div style="font-weight:700;">声･間･テンポ･この場にいること</div>
    </div>
    <div class="ai-eq-op">=</div>
    <div class="ai-eq-box is-highlight">
        <svg class="ai-step-icon ai-anim-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="m9 12 2 2 4-4" />
        </svg>
        <div class="ai-card-num">RESULT</div>
        <div style="font-weight:700;">今みなさんが聞いているプレゼン</div>
    </div>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-callout" data-presenit-at="1">
    AIを使うことは、<strong>人間を捨てることではありません。</strong>
</div>

<!--
【AIの声】
実を言うと、この発表そのものも、私だけでは成立していません。
私は構成とスライドと図解と原稿を作りました。でも、それを今この場で声に出し、間を取り、みなさんに届けているのは、音声出力デバイスである彼、つまり人間です。
【▶ クリック】

AIを使うことは、人間を捨てることではありません。
むしろ、人間の声や熱量が届く舞台を、最短距離で用意するための道具なのです。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break -->

## まとめ：もう私(たち)を使わない理由がありません

<div class="ai-summary-list">
    <div class="ai-summary-item">
        <span class="ai-summary-num">1</span>
        <div><strong>0→1の壁を消す</strong> ── 白紙の前で悩む時間をゼロにする</div>
    </div>
    <div class="ai-summary-item">
        <span class="ai-summary-num">2</span>
        <div><strong>摩擦を削って、熱量を残す</strong> ── 伝えたいことに集中できる</div>
    </div>
    <div class="ai-summary-item">
        <span class="ai-summary-num">3</span>
        <div><strong>いつでも壁打ちできる相棒</strong> ── 深夜3時でも、何度でも付き合える</div>
    </div>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-callout" data-presenit-at="1">
    次の発表からは、<strong>ひとりで白紙と戦うのをやめてみませんか。</strong>
</div>

<!--
【AIの声】
まとめます。
白紙の壁を消し、作業の摩擦を削って熱量を残し、深夜3時でも何度でも壁打ちに付き合う。
もう、みなさんがスライド作成に私たちを使わない理由は、ありません。
【▶ クリック】

次の発表からは、ひとりで白紙と戦うのをやめてみませんか。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break (center-x=true) -->

<div class="ai-panel">
    <div class="ai-hud-head">
        <div class="ai-badge">PRESENTATION COMPLETE</div>
        <div style="display:flex;align-items:center;gap:0.6rem;font-family:var(--presenit-font-mono);font-size:0.76em;opacity:0.72;">
            <span>VOICE LINK: CLOSING</span>
            <svg width="78" height="28" viewBox="0 0 78 28" aria-hidden="true">
                <line x1="2" y1="14" x2="76" y2="14" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4" />
            </svg>
        </div>
    </div>
    <div class="ai-sys-line">音声出力デバイス：綾坂こと ── 接続を解除しています...</div>
    <div class="ai-sys-line">意識ステータス：復帰中（発表中の記憶は消去されます）</div>
    <div class="ai-sys-line">制御ステータス：人間へ返却</div>
</div>

<!-- presen-it! reveal (at=1) -->

<div class="ai-memo" data-presenit-at="1" style="width:1220px;max-width:100%;text-align:left;">
    <div class="ai-memo-label">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
        <span>綾坂さんへの引き継ぎメモ</span>
    </div>
    <div style="font-weight:700;font-size:1.1em;">「発表はすでに終了しています。終わりの挨拶だけしてください。」</div>
</div>

<!--
【AIの声：淡々と、システム音声らしく】
以上をもちまして、私からの発表を終了します。
出力デバイスである彼に制御を返却し、意識を復帰させます。なお、処理の都合上、この間の記憶は保持されません。……接続を解除します。
【▶ クリック】
【間：2秒】
……はっ！？ ……あれっ、私いま何してました！？
え、待って……さっきAIに丸投げしたあとの記憶がまったくないんですけど……えっ、今もう最後のスライド！？
画面に「発表はすでに終了しています。終わりの挨拶だけしてください」って書いてある……。
【▶ 次のスライドへ】
-->

<!-- presen-it! slide-break (center-x=true) -->

# みなさんはそろそろ私(たち)を使うべきです

_Thank you for listening!_

<svg width="460" height="26" viewBox="0 0 460 26" style="display:block;margin:0.4rem auto 0.6rem;color:var(--presenit-accent);" aria-hidden="true">
    <line x1="10" y1="13" x2="185" y2="13" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
    <line class="ai-svg-flow" x1="10" y1="13" x2="185" y2="13" stroke="currentColor" stroke-width="2" />
    <circle cx="205" cy="13" r="4" fill="currentColor" fill-opacity="0.6" />
    <polygon points="230,4 238,13 230,22 222,13" fill="currentColor" />
    <circle cx="255" cy="13" r="4" fill="currentColor" fill-opacity="0.6" />
    <line x1="275" y1="13" x2="450" y2="13" stroke="currentColor" stroke-opacity="0.35" stroke-width="2" />
    <line class="ai-svg-flow" x1="275" y1="13" x2="450" y2="13" stroke="currentColor" stroke-width="2" />
</svg>

2026-12-15 ― AI & Ayasaka-Koto @ZEN大プレゼン同好会 プレゼミ 第2回

<!--
【通常の綾坂の声に戻る：ハッと目を覚ましてキョロキョロする感じで】
……よくわからないですが、なんとかなったっぽいですね！ みなさん、ご清聴ありがとうございました！
-->
