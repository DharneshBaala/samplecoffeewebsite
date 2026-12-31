import { FALLBACK_MENU_ITEMS } from "../data/fallbackMenu.js";

const RAW_API_URL = (import.meta.env.VITE_API_URL || "").trim();
const HAS_API = Boolean(RAW_API_URL);
// Support VITE_API_URL="/" for same-origin full-stack deployments (e.g., Vercel)
const API_BASE = RAW_API_URL === "/" ? "" : RAW_API_URL.replace(/\/$/, "");

export async function fetchMenuItems() {
  if (!HAS_API) {
    return { items: FALLBACK_MENU_ITEMS, source: "static" };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${API_BASE}/api/menu`, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (Array.isArray(data.items) && data.items.length > 0) {
      return { items: data.items, source: "api" };
    }
    return { items: FALLBACK_MENU_ITEMS, source: "static" };
  } catch {
    return { items: FALLBACK_MENU_ITEMS, source: "static" };
  }
}

export async function submitInquiry(payload) {
  if (!HAS_API) {
    return {
      ok: true,
      mode: "preview",
      message:
        "Preview mode active (no API connected). Connect VITE_API_URL to your deployed Express + MongoDB backend to store live inquiries.",
    };
  }

  const res = await fetch(`${API_BASE}/api/inquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Could not send inquiry. Please try again.");
  }

  return {
    ok: true,
    mode: "api",
    message:
      data.message || "Thank you — our cafe team received your inquiry and will reply soon.",
  };
}
