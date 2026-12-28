import { decks } from "@ayaexptech/presen-it/decks";
import {
  computeNextThemeState,
  parseThemePreference,
  parseViewMode,
  resolveEffectiveTheme,
  THEME_STORAGE_KEY,
  VIEW_STORAGE_KEY,
  type ColorSchemeMeta,
  type ThemePreference,
  type ViewMode,
} from "./preferences.ts";
import { toTalks, type Talk } from "./talks.ts";

const SVG_NS = "http://www.w3.org/2000/svg";

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: { className?: string; text?: string } = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (props.className) node.className = props.className;
  if (props.text !== undefined) node.textContent = props.text;
  node.append(...children);
  return node;
}

function visuallyHidden(text: string): HTMLSpanElement {
  return el("span", { className: "visually-hidden", text });
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore storage errors in restricted contexts.
  }
}

function getColorSchemeMeta(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

function setColorSchemeMeta(content: ColorSchemeMeta): void {
  const meta = getColorSchemeMeta();
  if (meta) meta.content = content;
}

function getSystemTheme(mediaQuery: MediaQueryList): ThemePreference {
  return mediaQuery.matches ? "dark" : "light";
}

function getStoredTheme(): ThemePreference | null {
  return parseThemePreference(readStorage(THEME_STORAGE_KEY));
}

function createThemeIcon(nextTheme: ThemePreference): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("aria-hidden", "true");

  if (nextTheme === "light") {
    svg.setAttribute("stroke-linecap", "round");
    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", "8");
    circle.setAttribute("cy", "8");
    circle.setAttribute("r", "3");
    const rays = document.createElementNS(SVG_NS, "path");
    rays.setAttribute(
      "d",
      "M8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1",
    );
    svg.append(circle, rays);
  } else {
    svg.setAttribute("stroke-linejoin", "round");
    const moon = document.createElementNS(SVG_NS, "path");
    moon.setAttribute("d", "M13.2 9.8A5.5 5.5 0 0 1 6.2 2.8a5.5 5.5 0 1 0 7 7Z");
    svg.append(moon);
  }
  return svg;
}

function createMetaIcon(kind: "event" | "date" | "slides"): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  if (kind === "event") {
    const pin = document.createElementNS(SVG_NS, "path");
    pin.setAttribute("d", "M8 14s4.5-3.8 4.5-7.5a4.5 4.5 0 1 0-9 0C3.5 10.2 8 14 8 14Z");
    const dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("cx", "8");
    dot.setAttribute("cy", "6.5");
    dot.setAttribute("r", "1.5");
    svg.append(pin, dot);
  } else if (kind === "date") {
    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", "2");
    rect.setAttribute("y", "3");
    rect.setAttribute("width", "12");
    rect.setAttribute("height", "11");
    rect.setAttribute("rx", "1.5");
    const lines = document.createElementNS(SVG_NS, "path");
    lines.setAttribute("d", "M5 1.5v2.5M11 1.5v2.5M2 6.5h12");
    svg.append(rect, lines);
  } else {
    const front = document.createElementNS(SVG_NS, "rect");
    front.setAttribute("x", "2");
    front.setAttribute("y", "2.5");
    front.setAttribute("width", "9.5");
    front.setAttribute("height", "7.5");
    front.setAttribute("rx", "1");
    const back = document.createElementNS(SVG_NS, "path");
    back.setAttribute("d", "M5 12.5h8.5a1 1 0 0 0 1-1V5.5");
    svg.append(front, back);
  }
  return svg;
}

function createActionLink(
  href: string,
  label: string,
  talkTitle: string,
  primary = false,
): HTMLAnchorElement {
  const link = el(
    "a",
    { className: primary ? "action-link primary" : "action-link" },
    label,
    visuallyHidden(`：${talkTitle}`),
  );
  link.href = href;
  return link;
}

function createFallbackThumbnail(talk: Talk): HTMLElement {
  const title = el("span", { className: "thumb-fallback-title", text: talk.title });
  const left = el("span", { text: talk.date?.label ?? talk.event ?? "" });
  const right = el("span", { text: `${talk.slideCount}枚` });
  const meta = el("div", { className: "thumb-fallback-meta" }, left, right);
  return el("div", { className: "thumb-fallback" }, title, meta);
}

function createTimeNode(talk: Talk): HTMLTimeElement | null {
  if (!talk.date) return null;
  const time = el("time", { text: talk.date.label });
  if (talk.date.datetime) time.dateTime = talk.date.datetime;
  return time;
}

function createCard(talk: Talk): HTMLLIElement {
  const card = el("li", { className: "deck-card" });
  card.dataset.theme = talk.theme;
  card.style.setProperty("--deck-hue", String(talk.hue));

  const thumbLink = el("a", { className: "thumb-link" });
  thumbLink.href = talk.url;
  thumbLink.setAttribute("aria-label", `${talk.title}のスライドを開く`);

  const img = document.createElement("img");
  img.className = "thumb-img";
  img.src = `${talk.url}ogp.png`;
  img.alt = "";
  img.width = 1200;
  img.height = 630;
  img.loading = "lazy";
  img.addEventListener(
    "error",
    () => {
      thumbLink.replaceChildren(createFallbackThumbnail(talk));
    },
    { once: true },
  );
  thumbLink.append(img);

  const titleLink = el("a", { text: talk.title });
  titleLink.href = talk.url;
  const heading = el("h3", { className: "card-title" }, titleLink);

  const body = el("div", { className: "card-body" }, heading);
  if (talk.description) {
    body.append(el("p", { className: "card-desc", text: talk.description }));
  }

  const meta = el("div", { className: "card-meta" });
  if (talk.event) {
    const eventItem = el(
      "span",
      { className: "meta-item meta-item-event" },
      createMetaIcon("event"),
      visuallyHidden("イベント："),
      el("span", { className: "meta-text", text: talk.event }),
    );
    eventItem.title = talk.event;
    meta.append(el("div", { className: "meta-line meta-line-event" }, eventItem));
  }

  const subLine = el("div", { className: "meta-line meta-line-sub" });
  const time = createTimeNode(talk);
  if (time) {
    subLine.append(
      el(
        "span",
        { className: "meta-item" },
        createMetaIcon("date"),
        visuallyHidden("講演日："),
        time,
      ),
    );
  }
  subLine.append(
    el(
      "span",
      { className: "meta-item" },
      createMetaIcon("slides"),
      visuallyHidden("スライド枚数："),
      `${talk.slideCount}枚`,
    ),
  );
  meta.append(subLine);
  body.append(meta);

  const actions = el(
    "div",
    { className: "card-actions" },
    createActionLink(talk.url, "スライドを開く", talk.title, true),
    createActionLink(talk.sourceUrl, "Markdownソース", talk.title),
  );

  card.append(thumbLink, body, actions);
  return card;
}

function renderGrid(container: HTMLElement, talks: readonly Talk[]): void {
  const list = el("ol", { className: "deck-grid" }, ...talks.map(createCard));
  list.setAttribute("role", "list");
  container.replaceChildren(list);
}

function renderList(container: HTMLElement, talks: readonly Talk[]): void {
  const wrap = el("div", { className: "table-wrap" });
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-labelledby", "talks-heading");

  const table = el("table", { className: "deck-table" });
  table.append(el("caption", { className: "visually-hidden", text: "講演資料一覧" }));

  const headRow = el("tr");
  for (const label of ["タイトル", "講演日", "イベント", "枚数", "操作"]) {
    const th = el("th", { text: label });
    th.scope = "col";
    headRow.append(th);
  }
  const thead = el("thead", {}, headRow);

  const tbody = el("tbody");
  for (const talk of talks) {
    const row = el("tr");
    row.style.setProperty("--deck-hue", String(talk.hue));

    const titleCell = el("th");
    titleCell.scope = "row";
    const titleLink = el("a", { className: "table-title-link", text: talk.title });
    titleLink.href = talk.url;
    titleCell.append(titleLink);
    if (talk.description) {
      titleCell.append(el("span", { className: "table-desc", text: talk.description }));
    }

    const dateCell = el("td", { className: "table-date" });
    dateCell.dataset.label = "講演日";
    const time = createTimeNode(talk);
    dateCell.append(time ?? "—");

    const eventCell = el("td", { className: "table-event", text: talk.event ?? "—" });
    eventCell.dataset.label = "イベント";

    const slidesCell = el("td", { className: "table-num", text: `${talk.slideCount}枚` });
    slidesCell.dataset.label = "枚数";

    const actionsWrap = el(
      "div",
      { className: "table-actions" },
      createActionLink(talk.url, "スライドを開く", talk.title, true),
      createActionLink(talk.sourceUrl, "Markdownソース", talk.title),
    );
    const actionsCell = el("td", {}, actionsWrap);
    actionsCell.dataset.label = "操作";

    row.append(titleCell, dateCell, eventCell, slidesCell, actionsCell);
    tbody.append(row);
  }

  table.append(thead, tbody);
  wrap.append(table);
  container.replaceChildren(wrap);
}

function renderEmpty(container: HTMLElement): void {
  const empty = el(
    "div",
    { className: "empty-state" },
    el("p", { className: "empty-title", text: "公開中のスライドはまだありません" }),
    el("p", { text: "講演が公開されると、ここに新しい順で表示されます。" }),
  );
  container.replaceChildren(empty);
}

function init(): void {
  const region = document.querySelector<HTMLElement>("#talks-region");
  const countBadge = document.querySelector<HTMLElement>("#talk-count");
  const gridBtn = document.querySelector<HTMLButtonElement>("#view-grid");
  const listBtn = document.querySelector<HTMLButtonElement>("#view-list");
  const themeBtn = document.querySelector<HTMLButtonElement>("#theme-toggle");
  const themeIcon = document.querySelector<HTMLElement>("#theme-icon");
  const themeLabel = document.querySelector<HTMLElement>("#theme-label");
  if (!region || !countBadge || !gridBtn || !listBtn || !themeBtn || !themeIcon || !themeLabel) {
    return;
  }

  const talks = toTalks(decks);
  countBadge.textContent = `${talks.length}件`;
  countBadge.hidden = false;

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  let viewMode: ViewMode = parseViewMode(readStorage(VIEW_STORAGE_KEY));

  const applyThemeButton = (): void => {
    const stored = getStoredTheme();
    const current = resolveEffectiveTheme(stored, getSystemTheme(mediaQuery));
    const next: ThemePreference = current === "dark" ? "light" : "dark";
    const label = next === "light" ? "Light" : "Dark";
    themeIcon.replaceChildren(createThemeIcon(next));
    themeLabel.textContent = label;
    const ariaLabel = `${label}テーマに切り替え`;
    themeBtn.setAttribute("aria-label", ariaLabel);
    themeBtn.title = ariaLabel;
  };

  const render = (): void => {
    gridBtn.setAttribute("aria-pressed", String(viewMode === "grid"));
    listBtn.setAttribute("aria-pressed", String(viewMode === "list"));

    if (talks.length === 0) {
      renderEmpty(region);
      return;
    }

    if (viewMode === "list") {
      renderList(region, talks);
    } else {
      renderGrid(region, talks);
    }
  };

  gridBtn.addEventListener("click", () => {
    if (viewMode === "grid") return;
    viewMode = "grid";
    writeStorage(VIEW_STORAGE_KEY, viewMode);
    render();
  });

  listBtn.addEventListener("click", () => {
    if (viewMode === "list") return;
    viewMode = "list";
    writeStorage(VIEW_STORAGE_KEY, viewMode);
    render();
  });

  themeBtn.addEventListener("click", () => {
    const { nextStored, metaContent } = computeNextThemeState(
      getStoredTheme(),
      getSystemTheme(mediaQuery),
    );
    if (nextStored === null) {
      removeStorage(THEME_STORAGE_KEY);
    } else {
      writeStorage(THEME_STORAGE_KEY, nextStored);
    }
    setColorSchemeMeta(metaContent);
    applyThemeButton();
  });

  mediaQuery.addEventListener("change", () => {
    if (getStoredTheme() === null) {
      applyThemeButton();
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === VIEW_STORAGE_KEY) {
      viewMode = parseViewMode(event.newValue);
      render();
    } else if (event.key === THEME_STORAGE_KEY) {
      const next = parseThemePreference(event.newValue);
      setColorSchemeMeta(next ?? "light dark");
      applyThemeButton();
    }
  });

  applyThemeButton();
  render();
}

init();
