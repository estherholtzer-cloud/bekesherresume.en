// Shared helpers: content loading, anonymous visit tracking, and scroll reveal.
import { DEFAULT_QUESTIONS, DEFAULT_SITE } from "/shared/defaults.js";

export async function loadContent() {
  try {
    const r = await fetch("/api/content");
    if (!r.ok) throw new Error();
    return await r.json();
  } catch {
    return { site: DEFAULT_SITE, questions: DEFAULT_QUESTIONS };
  }
}

function visitorId() {
  try {
    let id = localStorage.getItem("bk_vid");
    if (!id) { id = crypto.randomUUID(); localStorage.setItem("bk_vid", id); }
    return id;
  } catch { return null; }
}

export function track(type, data = {}) {
  const body = JSON.stringify({ type, visitorId: visitorId(), referrer: document.referrer, ...data });
  try {
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true });
  } catch {}
}

const io = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.08, rootMargin: "0px 0px -40px 0px" })
  : null;

export function reveal(el, delay = 0) {
  el.classList.add("reveal");
  el.style.setProperty("--d", delay);
  if (io) io.observe(el); else el.classList.add("in");
}

// Smooth fade-out before navigating to another page.
export function go(href) {
  document.body.classList.add("leaving");
  setTimeout(() => (location.href = href), 320);
}

export const FONTS = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Jost:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Great+Vibes&display=swap";

window.addEventListener("pageshow", () => document.body.classList.remove("leaving"));
