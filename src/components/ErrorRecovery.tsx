"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// When something breaks after the page has loaded (a browser extension changing the page, a tab
// left open across a website update, or Vercel's DDoS check stopping a background request), the
// page reloads itself once: a full load gets past all of these. If the same address fails again
// within a minute, it stays put and the short message below fades in, so it never reloads in a loop.
// (The message only fades in after a moment, so nobody sees it when the reload goes ahead.)
const KEY = "najdah-error-reload";
const WINDOW_MS = 60_000;

const TEXT = {
  en: {
    title: "This page didn’t load properly",
    body: "Please try again.",
    reload: "Reload page",
    home: "Go to the home page",
  },
  tr: {
    title: "Bu sayfa düzgün yüklenemedi",
    body: "Lütfen tekrar deneyin.",
    reload: "Sayfayı yenile",
    home: "Ana sayfaya git",
  },
  ar: {
    title: "لم يتم تحميل هذه الصفحة بشكل صحيح",
    body: "يرجى المحاولة مرة أخرى.",
    reload: "إعادة تحميل الصفحة",
    home: "الذهاب إلى الصفحة الرئيسية",
  },
};

function langOf(path: string) {
  const first = path.split("/")[1];
  return first === "tr" || first === "ar" ? first : "en";
}

export default function ErrorRecovery({ error }: { error: unknown }) {
  const lang = langOf(usePathname() ?? "/");

  useEffect(() => {
    console.error(error);
    const here = window.location.href;
    let last: { url?: string; at?: number } = {};
    try {
      last = JSON.parse(sessionStorage.getItem(KEY) || "{}");
    } catch {}
    if (last.url === here && Date.now() - (last.at ?? 0) < WINDOW_MS) {
      return; // already reloaded once for this address: don't loop
    }
    try {
      sessionStorage.setItem(
        KEY,
        JSON.stringify({ url: here, at: Date.now() }),
      );
    } catch {}
    window.location.reload();
  }, [error]);

  const t = TEXT[lang];
  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        padding: 24,
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
        color: "#111111",
        background: "#fff",
      }}
    >
      <style>{"@keyframes najdah-appear{from{opacity:0}to{opacity:1}}"}</style>
      <div
        style={{
          opacity: 0,
          animation: "najdah-appear .3s ease 1.5s forwards",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0 }}>{t.title}</h1>
        <p style={{ margin: 0, color: "#555" }}>{t.body}</p>
        <div
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => window.location.reload()}
            style={{
              background: "#f25a00",
              color: "#fff",
              border: 0,
              borderRadius: 999,
              padding: "12px 24px",
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            {t.reload}
          </button>
          <a
            href={lang === "en" ? "/" : `/${lang}`}
            style={{
              border: "2px solid #9a004e",
              color: "#9a004e",
              borderRadius: 999,
              padding: "10px 22px",
              fontSize: 16,
              textDecoration: "none",
            }}
          >
            {t.home}
          </a>
        </div>
      </div>
    </div>
  );
}
