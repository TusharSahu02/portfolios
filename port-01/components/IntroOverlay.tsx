"use client";

import { useEffect } from "react";

const DESKTOP_DURATION = 2700;
const MOBILE_DURATION = 2200;
const MOBILE_BREAKPOINT = 640;
const HATCH_FADE_MS = 340;
const SCAN_MS = 560;
const MAX_BOXES_DESKTOP = 42;
const MAX_BOXES_MOBILE = 28;
const AGENTS_DESKTOP = 150;
const AGENTS_MOBILE = 64;

const NAMED_CURSORS: Array<{ name: string; tone: "accent" | "fg" | "muted" }> =
  [
    { name: "Tushar", tone: "accent" },
    { name: "Agent", tone: "fg" },
    { name: "you", tone: "muted" },
  ];

const SELECTORS: Array<
  [
    string,
    string | ((el: Element, counts: Record<string, number>) => string),
    boolean?,
  ]
> = [
  ["main > header > :first-child", "Banner", true],
  ["#root > header a, #root > header button", ""],
  ["main > header img", "Photo"],
  ["main h1", "Name"],
  ["main h1 + p", "Role"],
  ["main h1 ~ p:last-child a, main h1 ~ p:last-child button", ""],
  ["main > header p.text-ok", "Status"],
  ["main > header .btn", "Button"],
  ["main h2", "Heading"],
  [
    "main .grid > a > p:first-child, main .grid > div > p:first-child",
    (_el, counts) => {
      counts.stat = (counts.stat || 0) + 1;
      return `Stat ${pad2(counts.stat)}`;
    },
  ],
  ["main .grid > a > p + p, main .grid > div > p + p", ""],
  ["main .frame img, main .frame svg, main .frame button", ""],
  [
    "main .frame p, main p, main li",
    (_el, counts) => {
      counts.copy = (counts.copy || 0) + 1;
      return `Copy ${pad2(counts.copy)}`;
    },
  ],
  ["main img", "Image"],
];

const EASE_STD = "cubic-bezier(.4,0,.2,1)";
const EASE_OUT_EXPO = "cubic-bezier(.16,1,.3,1)";
const EASE_IN_OUT = "cubic-bezier(.65,0,.35,1)";

const pad2 = (n: number) => String(n).padStart(2, "0");
const rand = (min: number, max: number) => min + Math.random() * (max - min);

const SHADOW_CSS = `
:host { all: initial; }
.o { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; overflow: hidden; contain: strict; }
.sheet { position: absolute; inset: 0; -webkit-backdrop-filter: grayscale(1); backdrop-filter: grayscale(1); }
.veil { position: absolute; inset: 0; background: rgb(var(--bg)); }
.dots { position: absolute; inset: 0; background-image: radial-gradient(rgb(var(--fg) / .10) 1px, transparent 1px); background-size: 18px 18px; }
.box { position: absolute; }
.edge { position: absolute; inset: 0; border: 1px solid rgb(var(--fg) / .5); border-radius: 3px; }
.hatch { position: absolute; inset: 0; background-image: repeating-linear-gradient(135deg, rgb(var(--fg) / .15) 0 1px, transparent 1px 8px); }
.glow { position: absolute; inset: -1px; border: 1px solid rgb(var(--accent)); border-radius: 3px; box-shadow: 0 0 14px rgb(var(--accent) / .45); opacity: 0; }
.img { position: absolute; left: 50%; top: 50%; width: 30px; height: 24px; transform: translate(-50%, -50%); color: rgb(var(--fg) / .5); }
.label { position: absolute; left: 5px; top: 5px; padding: 3px 5px 2px; border-radius: 2px; white-space: nowrap;
  font: 500 9px/1 "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .09em; text-transform: uppercase;
  color: rgb(255 255 255); background: rgb(var(--accent)); }
.rail { position: absolute; border: 0 dashed rgb(var(--fg) / .32); }
.cur { position: absolute; left: 0; top: 0; will-change: transform, opacity; }
.cur svg { display: block; width: 15px; height: 17px; overflow: visible; }
.tag { position: absolute; left: 12px; top: 14px; padding: 1px 5px; border-radius: 3px; white-space: nowrap;
  font: 500 10px/1.45 "Geist Mono", ui-monospace, monospace; }
.spark { position: absolute; left: 0; top: 0; width: 12px; height: 12px; margin: -6px 0 0 -6px; will-change: transform, opacity; }
.spark::before, .spark::after { content: ''; position: absolute; left: 50%; top: 50%; border-radius: 1px;
  background: linear-gradient(90deg, transparent, var(--s), transparent); }
.spark::before { width: 12px; height: 1.5px; margin: -.75px 0 0 -6px; }
.spark::after { width: 1.5px; height: 12px; margin: -6px 0 0 -.75px; background: linear-gradient(180deg, transparent, var(--s), transparent); }
.scan { position: absolute; left: 0; right: 0; top: 0; height: 2px; opacity: 0; background: rgb(var(--accent));
  box-shadow: 0 0 8px 1px rgb(var(--accent) / .7), 0 0 36px 10px rgb(var(--accent) / .18); }
.stamp { position: absolute; right: 16px; bottom: 14px; font: 500 10.5px/1 "Geist Mono", ui-monospace, monospace;
  letter-spacing: .08em; text-transform: uppercase; color: rgb(var(--muted)); font-variant-numeric: tabular-nums; }
.stamp b { color: rgb(var(--accent)); font-weight: 500; }
`;

const TONES: Record<"accent" | "fg" | "muted", [string, string]> = {
  accent: ["rgb(var(--accent))", "rgb(255 255 255)"],
  fg: ["rgb(var(--fg))", "rgb(var(--bg))"],
  muted: ["rgb(var(--muted))", "rgb(var(--bg))"],
};

const cursorSvg = (fill: string, stroke: string) =>
  `<svg viewBox="0 0 15 17"><path d="M1.3 1.3v12.6l3.5-3.2 2.5 5.4 2.2-1-2.5-5.3h5z" fill="${fill}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

function mk(cls: string, parent: ParentNode, html?: string) {
  const el = document.createElement("div");
  if (cls) el.className = cls;
  if (html) el.innerHTML = html;
  parent.appendChild(el);
  return el;
}

function getTextRect(el: Element): DOMRect | null {
  if (!/^(H1|H2|H3|P|LI)$/.test(el.tagName)) return null;
  const range = document.createRange();
  range.selectNodeContents(el);
  const r = range.getBoundingClientRect();
  return r.width > 0 && r.height > 0 ? r : null;
}

interface BoxItem {
  node: Element;
  rect: { left: number; top: number; right: number; bottom: number };
  photo: boolean;
  under: boolean;
  label: string;
}

function collectBoxes(vp: { w: number; h: number }, max: number): BoxItem[] {
  const out: BoxItem[] = [];
  const counts: Record<string, number> = {};
  const overlaps = (
    a: { left: number; top: number; right: number; bottom: number },
    b: { left: number; top: number; right: number; bottom: number }
  ) =>
    a.left < b.right - 2 &&
    b.left < a.right - 2 &&
    a.top < b.bottom - 2 &&
    b.top < a.bottom - 2;

  for (const [sel, labelDef, under] of SELECTORS) {
    for (const el of document.querySelectorAll(sel)) {
      if (out.length >= max) break;
      if (
        el.closest('[aria-hidden="true"]') &&
        el.tagName.toLowerCase() !== "svg"
      ) {
        continue;
      }
      const raw = getTextRect(el) || el.getBoundingClientRect();
      const bottom = Math.min(raw.bottom, vp.h - 4);
      if (
        raw.width < 12 ||
        bottom - raw.top < 10 ||
        raw.top > vp.h - 30 ||
        raw.bottom < 0 ||
        raw.width > vp.w * 1.2
      ) {
        continue;
      }
      const rect = { left: raw.left, top: raw.top, right: raw.right, bottom };
      if (
        out.some(
          (item) =>
            item.node.contains(el) ||
            el.contains(item.node) ||
            (!under && !item.under && overlaps(rect, item.rect))
        )
      ) {
        continue;
      }
      const photo =
        el.tagName === "IMG" ||
        el.tagName === "VIDEO" ||
        Boolean(el.querySelector?.(":scope > video, :scope > img"));
      const label =
        typeof labelDef === "function" ? labelDef(el, counts) : labelDef;
      out.push({
        node: el,
        rect,
        photo,
        under: Boolean(under),
        label: raw.width >= 70 && bottom - raw.top >= 16 ? label : "",
      });
    }
  }
  return out;
}

interface RailItem {
  x: number;
  y: number;
  len: number;
  across: boolean;
}

function collectRails(
  vp: { w: number; h: number },
  boxes: BoxItem[],
  isMobile: boolean
): RailItem[] {
  const rails: RailItem[] = [];
  const seen = new Set<string>();
  const add = (x: number, y: number, len: number, across: boolean) => {
    const key = (across ? "h" : "v") + Math.round((across ? y : x) / 6);
    if (!seen.has(key) && len >= 40) {
      seen.add(key);
      rails.push({ x, y, len, across });
    }
  };

  for (const el of document.querySelectorAll("main .frame")) {
    const r = el.getBoundingClientRect();
    if (r.top > vp.h || r.bottom < 0) continue;
    add(0, r.top, vp.w, true);
    if (r.bottom < vp.h) add(0, r.bottom, vp.w, true);
    add(r.left, 0, vp.h, false);
    add(r.right, 0, vp.h, false);
  }
  for (const b of boxes) {
    if (b.label) add(0, b.rect.top, vp.w, true);
  }
  const mainRect = document.querySelector("main")?.getBoundingClientRect();
  if (mainRect) {
    add(mainRect.left + 16, 0, vp.h, false);
    add(mainRect.right - 16, 0, vp.h, false);
  }
  return rails.slice(0, isMobile ? 10 : 18);
}

export function IntroOverlay() {
  useEffect(() => {
    const html = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.removeAttribute("data-intro");
      return;
    }

    const nav = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    if (nav && nav.type === "back_forward") {
      html.removeAttribute("data-intro");
      return;
    }

    let done = false;
    let host: HTMLDivElement | null = null;
    const timeouts: number[] = [];

    const finish = () => {
      if (done) return;
      done = true;
      for (const t of timeouts) window.clearTimeout(t);
      host?.remove();
      html.removeAttribute("data-intro");
      try {
        history.scrollRestoration = "auto";
      } catch {}
    };

    const rafId = window.requestAnimationFrame(() => {
      const vp = { w: window.innerWidth, h: window.innerHeight };
      const isMobile = vp.w < MOBILE_BREAKPOINT;
      const total = isMobile ? MOBILE_DURATION : DESKTOP_DURATION;
      const buildEnd = total - HATCH_FADE_MS - SCAN_MS;

      host = document.createElement("div");
      host.setAttribute("aria-hidden", "true");
      document.body.appendChild(host);
      const shadow = host.attachShadow({ mode: "open" });
      shadow.innerHTML = `<style>${SHADOW_CSS}</style>`;

      const root = mk("o", shadow);
      const sheet = mk("sheet", root);
      const veil = mk("veil", sheet);
      const dots = mk("dots", sheet);
      const railLayer = mk("", sheet);
      const underLayer = mk("", sheet);
      const boxLayer = mk("", sheet);
      const sparkLayer = mk("", sheet);
      const cursorLayer = mk("", sheet);
      const scan = mk("scan", root);
      const stamp = mk("stamp", root);

      html.setAttribute("data-intro", "play");

      const skip = () => {
        cleanupListeners();
        root
          .animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 200,
            easing: "ease-out",
            fill: "forwards",
          })
          .finished.then(finish, finish);
      };

      const onResize = () => {
        if (window.innerWidth !== vp.w) {
          cleanupListeners();
          finish();
        }
      };

      const opts: AddEventListenerOptions = { passive: true };
      const cleanupListeners = () => {
        for (const ev of ["pointerdown", "keydown", "wheel", "touchmove"]) {
          window.removeEventListener(ev, skip, opts);
        }
        window.removeEventListener("resize", onResize);
      };
      for (const ev of ["pointerdown", "keydown", "wheel", "touchmove"]) {
        window.addEventListener(ev, skip, opts);
      }
      window.addEventListener("resize", onResize);

      const boxes = collectBoxes(
        vp,
        isMobile ? MAX_BOXES_MOBILE : MAX_BOXES_DESKTOP
      );
      const rails = collectRails(vp, boxes, isMobile);

      const spawnSpark = (x: number, y: number, delay: number, scale = 1) => {
        const sp = mk("spark", sparkLayer);
        sp.style.setProperty(
          "--s",
          Math.random() < 0.45 ? "rgb(var(--accent))" : "rgb(var(--fg))"
        );
        const s = scale * rand(0.6, 1.25);
        const rot = rand(-40, 40);
        sp.animate(
          [
            {
              transform: `translate(${x}px, ${y}px) scale(0) rotate(${rot}deg)`,
              opacity: 0,
            },
            {
              transform: `translate(${x}px, ${y}px) scale(${s}) rotate(${rot + 45}deg)`,
              opacity: 1,
              offset: 0.35,
            },
            {
              transform: `translate(${x + rand(-6, 6)}px, ${y + rand(-8, 2)}px) scale(0) rotate(${rot + 90}deg)`,
              opacity: 0,
            },
          ],
          {
            delay,
            duration: rand(380, 560),
            easing: EASE_OUT_EXPO,
            fill: "both",
          }
        );
      };

      type Task =
        | { kind: "box"; b: BoxItem; y: number; key: number }
        | { kind: "rail"; r: RailItem; y: number; key: number };

      const tasks: Task[] = [];
      for (const b of boxes) {
        tasks.push({
          kind: "box",
          b,
          y: b.rect.top,
          key: b.rect.top / vp.h + rand(-0.25, 0.25),
        });
      }
      for (const r of rails) {
        const y = r.across ? r.y : 0;
        tasks.push({
          kind: "rail",
          r,
          y,
          key: y / vp.h + rand(-0.25, 0.25),
        });
      }
      tasks.sort((a, b) => a.key - b.key);

      const agentCount = isMobile ? AGENTS_MOBILE : AGENTS_DESKTOP;
      const tStart = buildEnd * 0.04;
      const tSpan = buildEnd * 0.78;
      let spawned = 0;

      const spawnCursor = (
        idx: number,
        from: { x: number; y: number },
        to: { x: number; y: number },
        start: number,
        dur: number
      ) => {
        const named = NAMED_CURSORS[idx];
        const tone = named
          ? named.tone
          : Math.random() < 0.2
            ? "accent"
            : Math.random() < 0.6
              ? "fg"
              : "muted";
        const [bg, fg] = TONES[tone];
        const cur = mk("cur", cursorLayer, cursorSvg(bg, fg));

        if (named || idx % (isMobile ? 8 : 7) === 0) {
          const tag = mk("tag", cur);
          tag.textContent = named
            ? named.name
            : `agent ${100 + Math.floor(rand(1, 899))}`;
          tag.style.cssText = `background:${bg};color:${fg}`;
          if (from.x > vp.w - 90) tag.style.left = `-${tag.offsetWidth + 2}px`;
          if (from.y > vp.h - 40) tag.style.top = `-${tag.offsetHeight + 2}px`;
        }

        const appear = Math.max(0, start - rand(120, 220));
        const endPos = {
          x: to.x + rand(-60, 60),
          y: to.y + rand(20, 70),
        };
        const totalDur = start + dur + rand(160, 320) - appear;
        const pct = (t: number) => (t - appear) / totalDur;

        const frames = [
          {
            offset: 0,
            transform: `translate(${from.x}px, ${from.y}px) scale(.2)`,
            opacity: 0,
            easing: EASE_OUT_EXPO,
          },
          {
            offset: pct(appear + 120),
            transform: `translate(${from.x}px, ${from.y}px) scale(1)`,
            opacity: 1,
            easing: EASE_STD,
          },
          {
            offset: pct(start),
            transform: `translate(${from.x}px, ${from.y}px) scale(1)`,
            opacity: 1,
            easing: EASE_STD,
          },
          {
            offset: pct(start + dur),
            transform: `translate(${to.x}px, ${to.y}px) scale(1)`,
            opacity: 1,
            easing: EASE_OUT_EXPO,
          },
          {
            offset: 1,
            transform: `translate(${endPos.x}px, ${endPos.y}px) scale(.6)`,
            opacity: 0,
          },
        ].filter((f, i, arr) => i === 0 || f.offset > arr[i - 1].offset);

        cur.animate(frames, {
          delay: appear,
          duration: totalDur,
          fill: "both",
        });
        spawnSpark(from.x + 2, from.y + 2, appear, 0.8);

        timeouts.push(
          window.setTimeout(() => {
            spawned++;
            stamp.innerHTML = `<b>${spawned}</b> agents building tusharsahu.in`;
          }, appear)
        );
      };

      let cursorIdx = 0;
      tasks.forEach((task, i) => {
        const delay = Math.max(
          0,
          tStart +
            (i / Math.max(1, tasks.length - 1)) * (tSpan - tStart) +
            rand(-40, 40)
        );

        if (task.kind === "box") {
          const { left, top, right, bottom } = task.b.rect;
          const w = right - left;
          const h = bottom - top;
          const dur = Math.min(
            isMobile ? 300 : 360,
            180 + Math.sqrt(w * h) * 0.9
          );
          const box = mk("box", task.b.under ? underLayer : boxLayer);
          box.style.cssText = `left:${left}px;top:${top}px;width:${w}px;height:${h}px`;
          const hatch = mk("hatch", box);
          mk("edge", box);
          const glow = mk("glow", box);

          if (task.b.photo && w > 40 && h > 30) {
            mk(
              "img",
              box,
              '<svg viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x=".6" y=".6" width="28.8" height="22.8" rx="2"/><circle cx="21" cy="7.5" r="2.6"/><path d="M1 20l8.5-8.5 6 6 4-4L29 21"/></svg>'
            );
          }
          if (task.b.label) {
            const lbl = mk("label", box);
            lbl.textContent = task.b.label;
          }

          box.animate(
            [
              { clipPath: "inset(0 100% 100% 0 round 3px)" },
              { clipPath: "inset(-20px -20px -20px -20px round 3px)" },
            ],
            { delay, duration: dur, easing: EASE_OUT_EXPO, fill: "both" }
          );
          glow.animate(
            [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 0 }],
            {
              delay: delay + dur * 0.8,
              duration: 420,
              easing: EASE_STD,
              fill: "both",
            }
          );
          hatch.animate([{ opacity: 1 }, { opacity: 0 }], {
            delay: buildEnd,
            duration: HATCH_FADE_MS,
            easing: EASE_STD,
            fill: "forwards",
          });
          spawnSpark(right, bottom, delay + dur * 0.85, 1.2);
          if (w * h > 9000) spawnSpark(left, top, delay + dur, 0.9);
          spawnCursor(
            cursorIdx++,
            { x: left, y: top },
            { x: right, y: bottom },
            delay,
            dur
          );
        } else {
          const { x, y, len, across } = task.r;
          const dur = isMobile ? 380 : 460;
          const rail = mk("rail", railLayer);
          rail.style.cssText = across
            ? `left:${x}px;top:${y}px;width:${len}px;border-top-width:1px`
            : `left:${x}px;top:${y}px;height:${len}px;border-left-width:1px`;
          const fromStart = Math.random() < 0.5;
          rail.style.transformOrigin = across
            ? fromStart
              ? "left"
              : "right"
            : fromStart
              ? "top"
              : "bottom";
          rail.animate(
            [
              { transform: across ? "scaleX(0)" : "scaleY(0)" },
              { transform: "none" },
            ],
            { delay, duration: dur, easing: EASE_OUT_EXPO, fill: "both" }
          );
          rail.animate([{ opacity: 1 }, { opacity: 0 }], {
            delay: buildEnd,
            duration: HATCH_FADE_MS,
            easing: EASE_STD,
            fill: "forwards",
          });
          const p0 = across
            ? { x: fromStart ? x : x + len, y }
            : { x, y: fromStart ? y : y + len };
          const p1 = across
            ? { x: fromStart ? x + len : x, y }
            : { x, y: fromStart ? y + len : y };
          const mid = {
            x: p0.x + (p1.x - p0.x) * 0.55,
            y: p0.y + (p1.y - p0.y) * 0.55,
          };
          spawnCursor(cursorIdx++, p0, mid, delay, dur * 0.55);
          spawnSpark(p1.x, p1.y, delay + dur * 0.9, 0.8);
        }
      });

      while (cursorIdx < agentCount) {
        const d = rand(tStart, tSpan);
        const p0 = { x: rand(0.05, 0.95) * vp.w, y: rand(0.08, 0.92) * vp.h };
        const p1 = { x: p0.x + rand(-140, 140), y: p0.y + rand(-80, 80) };
        spawnCursor(cursorIdx++, p0, p1, d, rand(260, 420));
      }

      for (let i = 0; i < (isMobile ? 10 : 22); i++) {
        spawnSpark(rand(0, vp.w), rand(0, vp.h), rand(0, buildEnd), 0.7);
      }

      veil.animate([{ opacity: 1 }, { opacity: 0.38 }], {
        delay: buildEnd,
        duration: HATCH_FADE_MS,
        easing: EASE_STD,
        fill: "both",
      });
      dots.animate([{ opacity: 1 }, { opacity: 0 }], {
        delay: buildEnd,
        duration: HATCH_FADE_MS,
        easing: EASE_STD,
        fill: "both",
      });
      stamp.animate(
        [
          { opacity: 0 },
          { opacity: 1, offset: 0.1 },
          { opacity: 1, offset: 0.88 },
          { opacity: 0 },
        ],
        { duration: buildEnd + HATCH_FADE_MS, fill: "both" }
      );

      const scanOpts: KeyframeAnimationOptions = {
        delay: buildEnd + HATCH_FADE_MS,
        duration: SCAN_MS,
        easing: EASE_IN_OUT,
        fill: "both",
      };
      scan.animate(
        [
          { transform: "translateY(-2px)" },
          { transform: `translateY(${vp.h}px)` },
        ],
        scanOpts
      );
      scan.animate(
        [
          { opacity: 0 },
          { opacity: 1, offset: 0.06 },
          { opacity: 1, offset: 0.88 },
          { opacity: 0 },
        ],
        scanOpts
      );
      sheet
        .animate(
          [
            { clipPath: "inset(0 0 0 0)" },
            { clipPath: `inset(${vp.h}px 0 0 0)` },
          ],
          scanOpts
        )
        .finished.then(
          () => {
            cleanupListeners();
            finish();
          },
          () => {}
        );

      timeouts.push(
        window.setTimeout(() => {
          cleanupListeners();
          finish();
        }, total + 1500)
      );
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      finish();
    };
  }, []);

  return null;
}
