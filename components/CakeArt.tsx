/**
 * Live drawing of a cake from a builder Design. Pure SVG, no hooks, so it can
 * render in the builder, in the admin and on the server alike.
 * Drawn on the white PoTiPa stand the shop uses in its own photos.
 */
import { CREAMS, EXTRAS, SIZES, SPONGES, DRIPS, optColor, type Design } from "@/lib/builder";
import type { Locale } from "@/lib/i18n";

/* ---------- colour helpers ---------- */
const hex2 = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c: number[]) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const mix = (a: string, b: string, t: number) => { const x = hex2(a), y = hex2(b); return toHex(x.map((v, i) => v + (y[i] - v) * t)); };
const light = (h: string, t: number) => mix(h, "#ffffff", t);
const dark = (h: string, t: number) => mix(h, "#2a1410", t);
const lum = (h: string) => { const [r, g, b] = hex2(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
const rnd = (i: number) => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };

const CX = 200;
const BOARD_Y = 318;

interface Tier { w: number; h: number; rx: number; ry: number; yb: number; yt: number; x0: number; x1: number }

function tiers(d: Design): Tier[] {
  const s = SIZES.find((x) => x.id === d.size) ?? SIZES[2];
  const base = 232 * s.w, H = 150 * s.h;
  const widths = s.tiers === 1 ? [base] : s.tiers === 2 ? [base, base * 0.7] : [base, base * 0.74, base * 0.5];
  const heights = s.tiers === 1 ? [H] : widths.map((_, i) => H * (1 - i * 0.08));
  const total = heights.reduce((a, b) => a + b, 0), room = 232;
  if (total > room) heights.forEach((_, i) => (heights[i] *= room / total));
  const out: Tier[] = []; let y = BOARD_Y;
  widths.forEach((w, i) => {
    const rx = w / 2, ry = rx * 0.2, h = heights[i];
    out.push({ w, h, rx, ry, yb: y, yt: y - h, x0: CX - rx, x1: CX + rx });
    y -= h;
  });
  return out;
}

/** Points around an ellipse; t=0 right, t=π/2 front. */
const ring = (rx: number, ry: number, cy: number, n: number, off = 0) =>
  Array.from({ length: n }, (_, i) => { const t = off + (i / n) * Math.PI * 2; return { x: CX + rx * Math.cos(t), y: cy + ry * Math.sin(t), front: Math.sin(t) >= 0, t }; });

function Stand({ rx }: { rx: number }) {
  const brx = rx + 30, bry = brx * 0.2;
  return (
    <g>
      <ellipse cx={CX} cy={462} rx={78} ry={12} fill="rgb(60 30 25 / .12)" />
      <path d={`M${CX - 70} 452 C${CX - 72} 420 ${CX - 30} 410 ${CX - 22} 392 L${CX - 16} 352 L${CX + 16} 352 L${CX + 22} 392 C${CX + 30} 410 ${CX + 72} 420 ${CX + 70} 452 Q${CX} 470 ${CX - 70} 452Z`} fill="url(#standG)" />
      <rect x={CX - 26} y={BOARD_Y + 22} width={52} height={14} rx={6} fill="#eceaea" />
      <ellipse cx={CX} cy={BOARD_Y + 10} rx={brx} ry={bry} fill="#e3dfdd" />
      <rect x={CX - brx} y={BOARD_Y} width={brx * 2} height={10} fill="#e9e6e4" />
      <ellipse cx={CX} cy={BOARD_Y} rx={brx} ry={bry} fill="#f7f6f5" />
      <text x={CX} y={BOARD_Y + bry * 0.78} textAnchor="middle" fontSize="11" fill="#3b2a26" opacity=".55" style={{ fontFamily: "var(--font-script)" }}>PoTiPa</text>
    </g>
  );
}

function Rosette({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  const e = dark(c, 0.2);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="3" rx="9.5" ry="4" fill={dark(c, 0.3)} opacity=".25" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <ellipse key={a} cx="0" cy="-4.6" rx="3.4" ry="5.6" fill={c} stroke={e} strokeWidth=".6" transform={`rotate(${a})`} />)}
      <circle r="4.4" fill={light(c, 0.15)} stroke={e} strokeWidth=".6" />
      <path d="M0-2.6A2.6 2.6 0 1 1-2.2 1.4" fill="none" stroke={e} strokeWidth=".7" />
      <ellipse cx="-2.6" cy="-3.4" rx="2" ry="1.1" fill="#fff" opacity=".5" />
    </g>
  );
}
function Ruffle({ x, y, s, c, t }: { x: number; y: number; s: number; c: string; t: number }) {
  const a = (t * 180) / Math.PI + 90, e = dark(c, 0.22);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M-7 2C-7-5-3-8 0-8C3-8 7-5 7 2C4 0 2 3 0 1C-2 3-4 0-7 2Z" fill={c} stroke={e} strokeWidth=".7" />
      <path d="M-4-1C-3-4-1-6 0-6M4-1C3-4 1-6 0-6" fill="none" stroke={e} strokeWidth=".5" opacity=".7" />
    </g>
  );
}
function Shell({ x, y, s, c, t }: { x: number; y: number; s: number; c: string; t: number }) {
  const a = (t * 180) / Math.PI + 90;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M-9 0C-6-6 4-7 9 0C4 5-6 5-9 0Z" fill={c} stroke={dark(c, 0.2)} strokeWidth=".8" />
      <path d="M-5-1 6 0M-4 2 5 1" stroke={dark(c, 0.2)} strokeWidth=".6" />
    </g>
  );
}

function Topping({ kind, x, y, s, i }: { kind: string; x: number; y: number; s: number; i: number }) {
  const g = (el: React.ReactNode) => <g transform={`translate(${x} ${y - 6 * s}) scale(${s})`}>{el}</g>;
  switch (kind) {
    case "fresas": return g(<><path d="M0 9C-8 3-8-6-2-8C0-8.6 2-8 3-7C8-4 7 4 0 9Z" fill="#d42a35" stroke="#8f1520" strokeWidth=".7" />
      <path d="M-1-6C2-5 3-1 1 5" stroke="#f7b0b0" strokeWidth="1.6" fill="none" opacity=".8" /><path d="M-3-8 0-11 2-8 5-9" stroke="#3f8a2e" strokeWidth="1.5" fill="none" /></>);
    case "frambuesas": return g(<><circle r="7.5" fill="#c41f3f" />{[0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx={Math.cos(k) * 4} cy={Math.sin(k) * 4 - 1} r="2.6" fill="#e2405e" />)}</>);
    case "arandanos": return g(<><circle r="6.5" fill="#2c2b52" /><circle cx="-2" cy="-2.5" r="2" fill="#6d6c9c" opacity=".7" /><path d="M-1.5-6.5 0-5 1.5-6.5" stroke="#15142e" strokeWidth="1" fill="none" /></>);
    case "moras": return g(<><circle r="7.5" fill={i % 2 ? "#141414" : "#c4183a"} />{Array.from({ length: 14 }, (_, k) => <circle key={k} cx={Math.cos(k * 2.4) * (2 + (k % 3) * 1.8)} cy={Math.sin(k * 2.4) * (2 + (k % 3) * 1.8)} r="1.1" fill="#fff" opacity=".35" />)}</>);
    case "bombones": return g(<><circle r="8" fill="#c99a35" />{Array.from({ length: 10 }, (_, k) => <circle key={k} cx={(rnd(k + i) - 0.5) * 10} cy={(rnd(k * 3 + i) - 0.5) * 10} r="1.8" fill={k % 2 ? "#f0d27a" : "#8a6418"} />)}<circle cx="-3" cy="-3" r="2" fill="#fff6d0" opacity=".7" /></>);
    case "bolas-coco": return g(<><circle r="8" fill="#fbf8f2" stroke="#e6ded2" strokeWidth=".6" />{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M${(rnd(k + i) - 0.5) * 11} ${(rnd(k * 5 + i) - 0.5) * 11}l2 1`} stroke="#d9cfbf" strokeWidth=".9" />)}</>);
  }
  return null;
}

function Flower({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-6" rx="4.5" ry="6.5" fill={c} stroke={dark(c, 0.15)} strokeWidth=".6" transform={`rotate(${a})`} />)}
      <circle r="3" fill="#f2c94c" />
    </g>
  );
}

const heart = (x: number, y: number, s: number) => `M${x} ${y + 4 * s}C${x - 7 * s} ${y - 1 * s} ${x - 4 * s} ${y - 7 * s} ${x} ${y - 3 * s}C${x + 4 * s} ${y - 7 * s} ${x + 7 * s} ${y - 1 * s} ${x} ${y + 4 * s}Z`;

function Outside({ d, ids }: { d: Design; ids: string }) {
  const T = tiers(d);
  const mer = d.finish === "merengue";
  const coat = mer ? "#fbf3e6" : d.colour;
  const dripC = optColor(DRIPS, d.drip);
  const pipe = mer ? "#fbf1e2" : lum(coat) > 0.82 ? "#fdfaf4" : light(coat, 0.22);
  const top = T[T.length - 1];
  const tops = d.toppings.length ? d.toppings : [];
  const els: React.ReactNode[] = [];

  T.forEach((t, ti) => {
    const body = `M${t.x0} ${t.yt}V${t.yb}A${t.rx} ${t.ry} 0 0 0 ${t.x1} ${t.yb}V${t.yt}A${t.rx} ${t.ry} 0 0 0 ${t.x0} ${t.yt}Z`;
    const clip = `${ids}-c${ti}`;
    els.push(
      <g key={`t${ti}`}>
        <clipPath id={clip}><path d={body} /></clipPath>
        <path d={body} fill={`url(#${ids}-body)`} />
        <g clipPath={`url(#${clip})`}>
          {d.finish === "espatula" && Array.from({ length: Math.floor(t.h / 13) }, (_, k) => (
            <path key={k} d={`M${t.x0} ${t.yt + 10 + k * 13}A${t.rx} ${t.ry} 0 0 0 ${t.x1} ${t.yt + 10 + k * 13}`} fill="none" stroke={dark(coat, 0.3)} strokeWidth={1.4 + rnd(k) * 1.2} opacity=".28" />
          ))}
          {mer && Array.from({ length: Math.max(4, Math.floor(t.h / 24)) }, (_, k) => {
            const y = t.yt + 8 + k * 24 + rnd(k) * 8, sx = t.x0 - 12;
            return <path key={k} d={`M${sx} ${y}C${sx + t.w * 0.28} ${y - 18 + rnd(k + 4) * 10} ${sx + t.w * 0.62} ${y + 16 - rnd(k + 5) * 8} ${t.x1 + 12} ${y + rnd(k + 8) * 8 - 4}`}
              fill="none" stroke={k % 2 ? "#b8752f" : "#d9a25e"} strokeWidth={6 + rnd(k + 9) * 12} opacity={0.22 + rnd(k + 3) * 0.38} strokeLinecap="round" />;
          })}
          {d.finish === "coco" && Array.from({ length: Math.floor((t.w * t.h) / 45) }, (_, k) => {
            const x = t.x0 + rnd(k) * t.w, y = t.yt + rnd(k + 500) * (t.h + t.ry), a = rnd(k + 9) * 6.28, l = 1.5 + rnd(k + 7) * 2.5;
            return <path key={k} d={`M${x} ${y}l${Math.cos(a) * l} ${Math.sin(a) * l}`} stroke={k % 4 ? "#fffdf6" : light(coat, 0.45)} strokeWidth={0.9 + rnd(k + 3) * 0.8} strokeLinecap="round" opacity={0.6 + rnd(k + 1) * 0.4} />;
          })}
          {d.decor.includes("corazones") && [-0.55, -0.15, 0.25, 0.62].map((f, k) => (
            <path key={k} d={heart(CX + f * t.rx, t.yt + t.h * (k % 2 ? 0.62 : 0.38) + 6, 1.5)} fill="none" stroke={dark(coat, 0.25)} strokeWidth="1.1" opacity=".7" />
          ))}
          {d.decor.includes("encaje") && Array.from({ length: Math.ceil(t.w / 10) + 1 }, (_, k) => {
            const x = t.x0 + k * 10, y = t.yb - 16 + Math.sin(((x - CX) / t.rx) * 0) * 0;
            const yy = y + t.ry * Math.sqrt(Math.max(0, 1 - ((x - CX) / t.rx) ** 2));
            return <g key={k} opacity=".85"><circle cx={x} cy={yy - 4} r="3.4" fill="none" stroke="#fff" strokeWidth="1" /><circle cx={x} cy={yy - 4} r="1" fill="#fff" /><path d={`M${x - 5} ${yy + 3}q5 6 10 0`} fill="none" stroke="#fff" strokeWidth="1" /></g>;
          })}
          {d.decor.includes("lazos") && <path d={`M${t.x0} ${t.yb - 14}A${t.rx} ${t.ry} 0 0 0 ${t.x1} ${t.yb - 14}V${t.yb - 6}A${t.rx} ${t.ry} 0 0 1 ${t.x0} ${t.yb - 6}Z`} fill="#c8263a" />}
          <rect x={t.x1 - t.w * 0.22} y={t.yt} width={t.w * 0.22} height={t.h + t.ry} fill="url(#shadeR)" />
        </g>
      </g>
    );

    // bottom border (front half only)
    if (d.borderBottom !== "none") {
      const n = Math.round(t.w / (d.borderBottom === "volantes" ? 9 : 13));
      ring(t.rx + 1, t.ry, t.yb, n * 2).filter((p) => p.front).forEach((p, k) => {
        els.push(d.borderBottom === "rosetas" ? <Rosette key={`bb${ti}${k}`} x={p.x} y={p.y - 3} s={0.95} c={pipe} />
          : d.borderBottom === "conchas" ? <Shell key={`bb${ti}${k}`} x={p.x} y={p.y - 3} s={0.95} c={pipe} t={p.t} />
          : <Ruffle key={`bb${ti}${k}`} x={p.x} y={p.y - 3} s={1} c={pipe} t={p.t} />);
      });
    }

    // top surface
    const isTop = ti === T.length - 1;
    els.push(<ellipse key={`top${ti}`} cx={CX} cy={t.yt} rx={t.rx} ry={t.ry} fill={isTop && dripC ? dripC : light(coat, mer ? 0 : 0.1)} />);
    if (mer) els.push(<ellipse key={`topm${ti}`} cx={CX} cy={t.yt} rx={t.rx * 0.45} ry={t.ry * 0.45} fill="#b9772f" opacity=".75" />);
    if (isTop && d.decor.includes("foto")) els.push(
      <g key="foto"><ellipse cx={CX} cy={t.yt} rx={t.rx * 0.5} ry={t.ry * 0.52} fill="#fff" /><ellipse cx={CX} cy={t.yt} rx={t.rx * 0.44} ry={t.ry * 0.44} fill="url(#photoG)" /></g>
    );

    // drip
    if (isTop && dripC) {
      const N = 40; let path = "";
      for (let k = 0; k <= N; k++) {
        const a = Math.PI - (k / N) * Math.PI;
        const x = CX + t.rx * Math.cos(a), y = t.yt + t.ry * Math.sin(a);
        path += (k ? "L" : "M") + `${x} ${y - 1}`;
      }
      let lower = "";
      for (let k = N; k >= 0; k--) {
        const a = Math.PI - (k / N) * Math.PI;
        const x = CX + t.rx * Math.cos(a), y = t.yt + t.ry * Math.sin(a);
        const len = k % 3 === 0 ? 10 + rnd(k) * t.h * 0.42 : 4 + rnd(k + 40) * 4;
        lower += `L${x + 2.6} ${y + 2}L${x + 2.6} ${y + len}Q${x} ${y + len + 5} ${x - 2.6} ${y + len}L${x - 2.6} ${y + 2}`;
      }
      els.push(<path key="drip" d={path + lower + "Z"} fill={dripC} stroke={dark(dripC, 0.12)} strokeWidth=".6" />);
      els.push(<path key="driph" d={path} fill="none" stroke={light(dripC, 0.4)} strokeWidth="1.2" opacity=".6" />);
    }

    // top border + toppings, depth sorted (back first)
    const items: { y: number; node: React.ReactNode }[] = [];
    if (mer && isTop) ring(t.rx * 0.78, t.ry * 0.78, t.yt, 12, 0.2).forEach((p, k) => items.push({ y: p.y, node: <path key={`mp${k}`} d={`M${p.x - 11} ${p.y + 4}Q${p.x - 8} ${p.y - 8} ${p.x} ${p.y - 16}Q${p.x + 8} ${p.y - 8} ${p.x + 11} ${p.y + 4}Z`} fill="url(#meringue)" stroke="#e5c9a3" strokeWidth=".6" /> }));
    if (d.borderTop !== "none" && !(mer && isTop)) {
      const n = Math.max(10, Math.round(t.w / 15));
      ring(t.rx * 0.9, t.ry * 0.9, t.yt, d.borderTop === "volantes" ? Math.round(n * 1.7) : n, 0.1).forEach((p, k) => {
        const node = d.borderTop === "rosetas" ? <Rosette key={`bt${ti}${k}`} x={p.x} y={p.y - 4} s={1.05} c={pipe} />
          : d.borderTop === "conchas" ? <Shell key={`bt${ti}${k}`} x={p.x} y={p.y - 2} s={1} c={pipe} t={p.t} />
          : <Ruffle key={`bt${ti}${k}`} x={p.x} y={p.y - 2} s={0.95} c={pipe} t={p.t} />;
        items.push({ y: p.y, node });
      });
    }
    if (isTop && tops.length) {
      const n = tops.length === 1 ? 7 : 8;
      ring(t.rx * 0.74, t.ry * 0.74, t.yt, n, 0.35).forEach((p, k) => items.push({ y: p.y + 0.5, node: <Topping key={`tp${k}`} kind={tops[k % tops.length]} x={p.x} y={p.y} s={1.05} i={k} /> }));
    }
    if (isTop && d.decor.includes("velas")) [-0.32, 0, 0.32].forEach((f, k) => {
      const x = CX + f * t.rx, y = t.yt - 2 + (k === 1 ? -t.ry * 0.3 : 0);
      items.push({ y: y + 0.2, node: <g key={`v${k}`}><rect x={x - 2.5} y={y - 34} width="5" height="34" rx="1.5" fill="#fff" stroke="#e7cfcf" /><path d={`M${x - 2.5} ${y - 28}l5 -4M${x - 2.5} ${y - 18}l5 -4M${x - 2.5} ${y - 8}l5 -4`} stroke="#e85353" strokeWidth="1.2" /><path d={`M${x} ${y - 46}Q${x + 4} ${y - 39} ${x} ${y - 35}Q${x - 4} ${y - 39} ${x} ${y - 46}Z`} fill="#f6b73c" /></g> });
    });
    items.sort((a, b) => a.y - b.y).forEach((it) => els.push(it.node));
  });

  // bows, flowers, text, topper on top of everything
  const t0 = T[0];
  if (d.decor.includes("lazos")) {
    const y = t0.yb - 10 + t0.ry;
    els.push(<g key="bow" transform={`translate(${CX} ${y})`}><path d="M0 0C-14-12-24-6-20 4C-16 10-6 6 0 0C6 6 16 10 20 4C24-6 14-12 0 0Z" fill="#d6304a" stroke="#8f1b2c" strokeWidth=".8" /><path d="M-2 1-9 18-4 16-1 20 0 2M2 1 9 18 4 16 1 20" fill="#c8263a" /><circle r="3.5" fill="#a81e33" /></g>);
  }
  if (d.decor.includes("flores")) {
    const pts = [[0.62, 0.05], [0.78, 0.22], [0.52, 0.3], [0.7, 0.48], [-0.7, 0.75]];
    pts.forEach(([fx, fy], k) => {
      const t = T[Math.min(T.length - 1, k < 2 ? T.length - 1 : 0)];
      els.push(<Flower key={`fl${k}`} x={CX + fx * t.rx} y={t.yt + fy * t.h + (k < 2 ? 0 : 6)} s={k === 1 ? 1.25 : 1} c={k % 2 ? "#f6c6d0" : "#ffffff"} />);
    });
  }
  if (d.text) {
    const t = T[0]; const ink = lum(coat) > 0.6 ? dark(coat, 0.7) : "#ffffff";
    els.push(<text key="txt" x={CX} y={t.yt + t.h * 0.55 + t.ry * 0.6} textAnchor="middle" fontSize={Math.min(30, (t.w * 1.5) / Math.max(6, d.text.length))} fill={ink} style={{ fontFamily: "var(--font-script)" }}>{d.text}</text>);
  }
  if (d.decor.includes("topper")) {
    const name = d.topperText || "♥"; const y = top.yt - 30;
    els.push(<g key="topper"><path d={`M${CX - 22} ${y + 6}L${CX - 22} ${top.yt + 2}M${CX + 22} ${y + 6}L${CX + 22} ${top.yt + 2}`} stroke="#c9a14a" strokeWidth="2" />
      <text x={CX} y={y + 4} textAnchor="middle" fontSize={Math.min(40, 260 / Math.max(3, name.length))} fill="#c9a14a" stroke="#8a6d14" strokeWidth=".6" style={{ fontFamily: "var(--font-script)" }}>{name}</text></g>);
  }

  return (
    <>
      <defs>
        <linearGradient id={`${ids}-body`} x1="0" x2="1">
          <stop offset="0" stopColor={dark(coat, 0.14)} /><stop offset=".22" stopColor={light(coat, 0.12)} /><stop offset=".55" stopColor={coat} /><stop offset="1" stopColor={dark(coat, 0.2)} />
        </linearGradient>
      </defs>
      <Stand rx={t0.rx} />
      {els}
    </>
  );
}

export function sliceLegend(d: Design, locale: Locale) {
  const lab = (list: typeof SPONGES, id: string) => list.find((o) => o.id === id)?.label[locale] ?? id;
  const out = [{ label: lab(SPONGES, d.sponge), c: optColor(SPONGES, d.sponge) ?? "#f1dca6" }, { label: lab(CREAMS, d.cream), c: optColor(CREAMS, d.cream) ?? "#fbf6ec" }];
  d.extras.forEach((x) => out.push({ label: lab(EXTRAS, x), c: optColor(EXTRAS, x) ?? "#ddd" }));
  return out;
}

function Inside({ d, locale, labels = true }: { d: Design; locale: Locale; labels?: boolean }) {
  const sp = optColor(SPONGES, d.sponge) ?? "#f1dca6";
  const cr = optColor(CREAMS, d.cream) ?? "#fbf6ec";
  const ex = d.extras.map((x) => ({ c: optColor(EXTRAS, x) ?? "#ddd", id: x }));
  const coat = d.finish === "merengue" ? "#fbf3e6" : d.colour;
  // build layer stack from bottom: sponge, cream, extra, sponge, cream, extra..., sponge on top
  const stack: { c: string; h: number; label: string }[] = [];
  const lab = (list: typeof SPONGES, id: string) => list.find((o) => o.id === id)?.label[locale] ?? id;
  const rounds = Math.max(2, ex.length + 1);
  for (let i = 0; i < rounds; i++) {
    stack.push({ c: sp, h: 34, label: lab(SPONGES, d.sponge) });
    if (i < rounds - 1 || rounds === 1) {
      stack.push({ c: cr, h: 13, label: lab(CREAMS, d.cream) });
      if (ex[i]) stack.push({ c: ex[i].c, h: 11, label: lab(EXTRAS, ex[i].id) });
    }
  }
  const H = stack.reduce((a, s) => a + s.h, 0);
  const x0 = 40, w = 200, yb = 400; let y = yb;
  const placed = stack.map((s) => { y -= s.h; return { ...s, y }; });
  // one label per distinct ingredient, spread out so they never overlap
  const legend: { label: string; ty: number; c: string }[] = [];
  for (const p of [...placed].reverse()) if (!legend.find((l) => l.label === p.label)) legend.push({ label: p.label, ty: p.y + p.h / 2, c: p.c });
  legend.sort((a, b) => a.ty - b.ty);
  const ly = legend.map((l) => l.ty);
  for (let i = 1; i < ly.length; i++) ly[i] = Math.max(ly[i], ly[i - 1] + 22);
  const over = ly.length ? ly[ly.length - 1] - (yb - 6) : 0;
  if (over > 0) for (let i = 0; i < ly.length; i++) ly[i] -= over;
  return (
    <g>
      <ellipse cx={x0 + w / 2} cy={yb + 18} rx={w * 0.62} ry={12} fill="rgb(60 30 25 / .1)" />
      <rect x={x0 - 18} y={yb} width={w + 36} height={10} rx={3} fill="#efecea" />
      <rect x={x0 - 7} y={yb - H - 9} width={w + 14} height={H + 9} rx={10} fill={coat} />
      {placed.map((s, i) => {
        const yy = s.y;
        const wave = `M${x0} ${yy + s.h}V${yy + 2}${Array.from({ length: 10 }, (_, k) => `Q${x0 + (k + 0.5) * (w / 10)} ${yy + (k % 2 ? 3 : -1.5)} ${x0 + (k + 1) * (w / 10)} ${yy + 1}`).join("")}V${yy + s.h}Z`;
        return (
          <g key={i}>
            <path d={wave} fill={s.c} />
            {s.h > 20 && Array.from({ length: 24 }, (_, k) => <circle key={k} cx={x0 + 6 + rnd(i * 50 + k) * (w - 12)} cy={yy + 6 + rnd(i * 70 + k) * (s.h - 10)} r={0.8 + rnd(k) * 1.2} fill={dark(s.c, 0.18)} opacity=".35" />)}
          </g>
        );
      })}
      {labels && legend.map((l, i) => (
        <g key={l.label}>
          <path d={`M${x0 + w + 9} ${l.ty}L${x0 + w + 24} ${l.ty}L${x0 + w + 34} ${ly[i]}H${x0 + w + 40}`} fill="none" stroke="#3b2a26" strokeWidth=".8" opacity=".45" />
          <circle cx={x0 + w + 48} cy={ly[i]} r="5" fill={l.c} stroke="rgb(0 0 0 / .15)" />
          <text x={x0 + w + 58} y={ly[i] + 4.5} fontSize="13" fill="#3b2a26">{l.label}</text>
        </g>
      ))}
    </g>
  );
}

export default function CakeArt({ design, view = "out", locale = "es", className, idPrefix = "ca", labels = true }: { design: Design; view?: "out" | "in"; locale?: Locale; className?: string; idPrefix?: string; labels?: boolean }) {
  // grow the frame upwards when tall cakes, toppers or candles would be cut off
  const T = tiers(design), topY = T[T.length - 1].yt - T[T.length - 1].ry;
  const need = topY - (design.decor.includes("topper") ? 64 : design.decor.includes("velas") ? 56 : design.decor.includes("flores") ? 26 : 22);
  const vy = Math.min(60, need), vh = 480 - vy, vw = 320 * (vh / 420);
  return (
    <svg viewBox={view === "in" ? (labels ? "10 150 470 280" : "16 150 252 280") : `${200 - vw / 2} ${vy} ${vw} ${vh}`} className={className} role="img" aria-hidden>
      <defs>
        <linearGradient id="standG" x1="0" x2="1"><stop offset="0" stopColor="#dedad8" /><stop offset=".35" stopColor="#ffffff" /><stop offset="1" stopColor="#cfcac8" /></linearGradient>
        <linearGradient id="shadeR" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#2a1410" stopOpacity=".16" /></linearGradient>
        <linearGradient id="meringue" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fbf1e2" /><stop offset=".6" stopColor="#e6b77a" /><stop offset="1" stopColor="#a8682a" /></linearGradient>
        <linearGradient id="photoG" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f7d6c9" /><stop offset=".5" stopColor="#bfd9e8" /><stop offset="1" stopColor="#f2e1a5" /></linearGradient>
      </defs>
      {view === "in" ? <Inside d={design} locale={locale} labels={labels} /> : <Outside d={design} ids={idPrefix} />}
    </svg>
  );
}
