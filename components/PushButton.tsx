"use client";
import { useEffect, useState } from "react";
import { AD, useAdminLang } from "@/lib/adminI18n";

type St = "loading" | "unsupported" | "off" | "on" | "denied" | "busy";
const b64 = (s: string) => {
  const p = "=".repeat((4 - (s.length % 4)) % 4), r = atob((s + p).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(r, (c) => c.charCodeAt(0));
};

export default function PushButton({ compact }: { compact?: boolean }) {
  const [lang] = useAdminLang();
  const a = AD[lang];
  const [st, setSt] = useState<St>("loading");
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window)) return setSt("unsupported");
      const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/admin" });
      const sub = await reg.pushManager.getSubscription();
      if (Notification.permission === "denied") return setSt("denied");
      if (sub) return setSt("on");
      setSt("off");
    })().catch(() => setSt("unsupported"));
  }, []);

  useEffect(() => { // keep the server in sync (also after DB resets / role or language changes)
    if (st !== "on") return;
    navigator.serviceWorker.ready.then((r) => r.pushManager.getSubscription()).then((sub) => {
      if (sub) fetch("/api/admin/push", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...sub.toJSON(), lang }) }).catch(() => {});
    }).catch(() => {});
  }, [st, lang]);

  async function enable() {
    setErr(""); setSt("busy");
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") return setSt("denied");
      const reg = await navigator.serviceWorker.ready;
      const { publicKey } = await (await fetch("/api/admin/push")).json();
      const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(publicKey) }));
      const r = await fetch("/api/admin/push", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...sub.toJSON(), lang }) });
      if (!r.ok) throw new Error("server");
      setSt("on");
    } catch { setErr("No se pudo activar"); setSt("off"); }
  }
  async function disable() {
    setSt("busy");
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) { await fetch("/api/admin/push", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ endpoint: sub.endpoint }) }); await sub.unsubscribe(); }
    setSt("off");
  }

  if (st === "loading" || st === "unsupported") return null;
  if (compact) {
    const base = "grid h-10 w-10 place-items-center rounded-full border text-lg";
    if (st === "denied") return <span title={a.push_denied} role="img" aria-label={a.push_denied} className={`${base} border-white/10 opacity-40`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/><path d="M4 4l16 16"/></svg></span>;
    if (st === "on") return <button onClick={disable} title={a.push_on} className={`${base} relative border-white/15`} aria-label={a.push_on}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg><span className="absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400" /></button>;
    return <button onClick={enable} disabled={st === "busy"} title={a.push_off} className={`${base} border-coral bg-coral/20 disabled:opacity-50`} aria-label={a.push_off}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/></svg></button>;
  }
  if (st === "denied") return <span className="text-xs text-white/40">Avisos bloqueados en el navegador</span>;
  if (st === "on") return <button onClick={disable} className="rounded-full border border-white/20 px-4 py-2 text-sm">Avisos activados</button>;
  return <button onClick={enable} disabled={st === "busy"} className="rounded-full bg-coral px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Activar avisos{err && `: ${err}`}</button>;
}
