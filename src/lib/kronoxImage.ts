// Rebranded Kronox product photos.
//
// The original product photos carry MARS marks. Each rebranded batch is
// uploaded to the `kronox/products/` blob folder and listed here, keyed by the
// old image's path inside the `mars-valves` container. The backend API still
// returns the old links, so every API response is passed through
// `rebrandImages()` (see api/axiosClient.ts) and every hard-coded link through
// `kronoxImage()`. Keys are exact paths, matched by comparing the photos
// themselves, because the API reuses the same photo under different names
// (e.g. two-piece/hp-bv-2.jpg is the KX-24 photo).

const KX = "https://pblol2.blob.core.windows.net/kronox/products/";
const OLD_PREFIX = "pblol2.blob.core.windows.net/mars-valves/";

/** Old path inside mars-valves (decoded) -> rebranded Kronox URL. */
const REBRANDED: Record<string, string> = {
  "ball-valves/fire-safe/series-28.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-28.jpg",
  "ball-valves/one-piece/10-10.png":
    KX + "One-piece-ball-valves/series-10-10.png",
  "ball-valves/one-piece/10-30.png":
    KX + "One-piece-ball-valves/series-10-30.png",
  "ball-valves/one-piece/10-40.jpg":
    KX + "One-piece-ball-valves/series-10-40.jpg",
  "ball-valves/one-piece/10-50.jpg":
    KX + "One-piece-ball-valves/series-10-50.jpg",
  "ball-valves/one-piece/F10-20.jpg":
    KX + "One-piece-ball-valves/series-f10-20.jpg",
  "ball-valves/one-piece/F10-30.png":
    KX + "One-piece-ball-valves/series-f10-30.png",
  "ball-valves/one-piece/F10-50.png":
    KX + "One-piece-ball-valves/series-f10-50.png",
  "ball-valves/one-piece/F10-60.jpg":
    KX + "One-piece-ball-valves/series-f10-60.jpg",
  "ball-valves/series-10-10.png":
    KX + "One-piece-ball-valves/series-10-10.png",
  "ball-valves/series-20-20.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-20.jpg",
  "ball-valves/series-20-40.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-40.jpg",
  // The API's KX-22 photo is actually the KX-20-20 lever valve; show
  // the real KX-22 (direct mount, actuated) photo instead, as on the cards.
  "ball-valves/series-22.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-22.png",
  "ball-valves/two-piece/eco-2.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-10.jpg",
  "ball-valves/two-piece/eco-2/20-20.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-10.jpg",
  "ball-valves/two-piece/hp-2.png":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-22.png",
  "ball-valves/two-piece/hp-bv-2.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-24.jpg",
  "mars series images/economical-two-piece-ball-valve/series-20-10.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-10.jpg",
  "mars series images/economical-two-piece-ball-valve/series-20-20.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-20.jpg",
  "mars series images/economical-two-piece-ball-valve/series-20-30.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-30.jpg",
  "mars series images/economical-two-piece-ball-valve/series-20-40.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-20-40.jpg",
  "mars series images/economical-two-piece-ball-valve/series-f20-60.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-f20-60.jpg",
  "mars series images/economical-two-piece-ball-valve/series-f20b-2c.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-f20b-2c.jpg",
  "mars series images/economical-two-piece-ball-valve/series-f20b-3c.jpg":
    KX + "Economical%202-Piece%20Ball%20Valves/series-f20b-3c.jpg",
  "mars series images/high-performance-two-piece-ball-valve/series-20-50.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-20-50.jpg",
  "mars series images/high-performance-two-piece-ball-valve/series-22.png":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-22.png",
  "mars series images/high-performance-two-piece-ball-valve/series-28.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-28.jpg",
  "mars series images/high-performance-two-piece-ball-valve/series-f20-80.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-f20-80.jpg",
  "mars series images/high-performance-two-piece-ball-valve/series-f202d.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-f202d.jpg",
  "mars series images/high-performance-two-piece-ball-valve/series-f21-10.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-f21-10.jpg",
  "mars series images/high-performance-two-piece-ball-valve/series-f21-20.jpg":
    KX + "High%20Performance%202-Piece%20Ball%20Valves/series-f21-20.jpg",
  "mars series images/high-pressure-two-piece-ball-valve/series-24.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-24.jpg",
  "mars series images/high-pressure-two-piece-ball-valve/series-f21-70.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-f21-70.jpg",
  "mars series images/high-pressure-two-piece-ball-valve/series-f21-90.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-f21-90.jpg",
  "mars series images/high-pressure-two-piece-ball-valve/series-f21-9k.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-f21-9k.jpg",
  "mars series images/high-pressure-two-piece-ball-valve/series-f22-40.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-f22-50.jpg",
  "mars series images/high-pressure-two-piece-ball-valve/series-f22-50.jpg":
    KX + "High%20Pressure%202-Piece%20Ball%20Valves/series-f22-50.jpg",
  "mars series images/one-piece-ball-valves/series-10-10.png":
    KX + "One-piece-ball-valves/series-10-10.png",
  "mars series images/one-piece-ball-valves/series-10-30.png":
    KX + "One-piece-ball-valves/series-10-30.png",
  "mars series images/one-piece-ball-valves/series-10-40.jpg":
    KX + "One-piece-ball-valves/series-10-40.jpg",
  "mars series images/one-piece-ball-valves/series-10-50.jpg":
    KX + "One-piece-ball-valves/series-10-50.jpg",
  "mars series images/one-piece-ball-valves/series-f10-20.jpg":
    KX + "One-piece-ball-valves/series-f10-20.jpg",
  "mars series images/one-piece-ball-valves/series-f10-30.png":
    KX + "One-piece-ball-valves/series-f10-30.png",
  "mars series images/one-piece-ball-valves/series-f10-50.png":
    KX + "One-piece-ball-valves/series-f10-50.png",
  "mars series images/one-piece-ball-valves/series-f10-60.jpg":
    KX + "One-piece-ball-valves/series-f10-60.jpg",
  "ball-valves/series-50.jpg":
    KX + "Economical%203-Piece%20Ball%20Valves/series-50.jpg",
  "ball-valves/three-piece/eco-3.jpg":
    KX + "Economical%203-Piece%20Ball%20Valves/series-50.jpg",
  "catalogs/series-50.jpg":
    KX + "Economical%203-Piece%20Ball%20Valves/series-50.jpg",
  "mars series images/economical-three-piece-ball-valve/series-50.jpg":
    KX + "Economical%203-Piece%20Ball%20Valves/series-50.jpg",
  "mars series images/economical-three-piece-ball-valve/series-55.jpg":
    KX + "Economical%203-Piece%20Ball%20Valves/series-55.jpg",
  "mars series images/economical-three-piece-ball-valve/series-55a.jpg":
    KX + "Economical%203-Piece%20Ball%20Valves/series-55a.jpg",
  "ball-valves/fire-safe/series-83.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "ball-valves/fire-safe/series-88.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-88.png",
  "ball-valves/meta-seat/3-p.jpg":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "ball-valves/series-77.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png?v=2",
  "ball-valves/series-83.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "ball-valves/series-88.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-88.png",
  "ball-valves/three-piece/hp-3.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png?v=2",
  "ball-valves/three-piece/series-77.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png?v=2",
  "ball-valves/three-piece/series-83.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "ball-valves/three-piece/series-88.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-88.png",
  "ball-valves/v-port/77v.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png?v=2",
  "ball-valves/v-port/83v.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "ball-valves/v-port/88v.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-88.png",
  "mars series images/high-performance-three-piece-ball-valve/series-f86a.jpg":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-f86a.jpg",
  "mars series images/high-performance-three-piece-ball-valve/series-77.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png?v=2",
  "mars series images/high-performance-three-piece-ball-valve/series-83.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "mars series images/high-performance-three-piece-ball-valve/series-88.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-88.png",
  "ball-valves/three-piece/jacket-3.jpg":
    KX + "Steam%20Jacketed%203-Piece%20Ball%20Valves/series-83j.jpg",
  "mars series images/steam-jacketed-three-piece-ball-valve/series-83j.jpg":
    KX + "Steam%20Jacketed%203-Piece%20Ball%20Valves/series-83j.jpg",
  "mars series images/steam-jacketed-three-piece-ball-valve/series-88j.jpg":
    KX + "Steam%20Jacketed%203-Piece%20Ball%20Valves/series-88j.jpg",
  "ball-valves/flanged/water-type.png":
    KX + "By%20Series/series-99.png",
  "ball-valves/meta-seat/flanged-ball.jpg":
    KX + "By%20Series/series-90d.jpg",
  "ball-valves/s33.jpg":
    KX + "By%20Series/s33.jpg",
  "ball-valves/sanitary-ball-valves/eco-san.png":
    KX + "By%20Series/series-50sn.png",
  "ball-valves/sanitary-ball-valves/hp-san.png":
    KX + "By%20Series/series77sn.png",
  "ball-valves/sanitary-ball-valves/multi-port-san.jpg":
    KX + "By%20Series/series-36sn.jpg",
  "ball-valves/series-36sn.jpg":
    KX + "By%20Series/series-36sn.jpg",
  "ball-valves/series-50sn.png":
    KX + "By%20Series/series-50sn.png",
  "ball-valves/series-77sn.png":
    KX + "By%20Series/series77sn.png",
  "ball-valves/series-99.png":
    KX + "By%20Series/series-99.png",
  "ball-valves/three-piece/series-90d.jpg":
    KX + "By%20Series/series-90d.jpg",
  "ball-valves/three-piece/series77sn.png":
    KX + "By%20Series/series77sn.png",
  "ball-valves/v-port/99v.png":
    KX + "By%20Series/series-99.png",
  "ball-valves/fire-safe/series-90.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-90.png",
  "ball-valves/fire-safe/series-90d.jpg":
    KX + "Fire%20Safe%20Ball%20Valves/series-90d.jpg",
  "ball-valves/fire-safe/series-91d.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-91d.png",
  "ball-valves/flanged/hp-flanged.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-90.png",
  "ball-valves/series90D.jpg":
    KX + "Fire%20Safe%20Ball%20Valves/series-90d.jpg",
  "ball-valves/v-port/90v.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-90.png",
  "ball-valves/v-port/91dv.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-91d.png",
  "mars series images/v-port-ball-valves/series-77v.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png?v=2",
  "mars series images/v-port-ball-valves/series-83v.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-83.png",
  "mars series images/v-port-ball-valves/series-88v.png":
    KX + "High%20Performance%203-Piece%20Ball%20Valves/series-88.png",
  "mars series images/v-port-ball-valves/series-90v.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-90.png",
  "mars series images/v-port-ball-valves/series-90dv.png":
    KX + "By%20Series/series-90d.jpg",
  "mars series images/v-port-ball-valves/series-91dv.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-91d.png",
  "mars series images/v-port-ball-valves/series-99v.png":
    KX + "By%20Series/series-99.png",
  "mars series images/fire-safe-ball-valves/series-90.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-90.png",
  "mars series images/fire-safe-ball-valves/series-91d.png":
    KX + "Fire%20Safe%20Ball%20Valves/series-91d.png",
  "mars series images/three-way-multi-port-ball-valve/series-38.jpg":
    KX + "3-Way%20Multi-Port%20Ball%20Valves/series-38.jpg",
  "mars series images/three-way-multi-port-ball-valve/series-39.png":
    KX + "3-Way%20Multi-Port%20Ball%20Valves/series-39.png",
  "mars series images/three-way-multi-port-ball-valve/series-f36-40.jpg":
    KX + "3-Way%20Multi-Port%20Ball%20Valves/series-f36-40.jpg",
  "mars series images/three-way-multi-port-ball-valve/series-f36-60.jpg":
    KX + "3-Way%20Multi-Port%20Ball%20Valves/series-f36-60.jpg",
  // same photo as KX-38
  "ball-valves/multi-port-valve/3-way-multi.jpg":
    KX + "3-Way%20Multi-Port%20Ball%20Valves/series-38.jpg",
  "mars series images/three-four-five-way-ball-valve/series-30.png":
    KX + "3-4-5-Way%20Ball%20Valves/series-30.png",
  "mars series images/three-four-five-way-ball-valve/series-30m.jpg":
    KX + "3-4-5-Way%20Ball%20Valves/series-30m.jpg",
  "mars series images/three-four-five-way-ball-valve/series-33.png":
    KX + "3-4-5-Way%20Ball%20Valves/series-33.png",
  "mars series images/three-four-five-way-ball-valve/series-36.jpg":
    KX + "3-4-5-Way%20Ball%20Valves/series-36.jpg",
  "mars series images/three-four-five-way-ball-valve/series-f35.jpg":
    KX + "3-4-5-Way%20Ball%20Valves/series-f35.jpg",
  "mars series images/three-four-five-way-ball-valve/series-f51.jpg":
    KX + "3-4-5-Way%20Ball%20Valves/series-f51.jpg",
  "mars series images/three-four-five-way-ball-valve/series-f52.jpg":
    KX + "3-4-5-Way%20Ball%20Valves/series-f52.jpg",
  // same photo as KX-30
  "ball-valves/multi-port-valve/3-4-5.png":
    KX + "3-4-5-Way%20Ball%20Valves/series-30.png",
  "ball-valves/cyrogenic/3-piece.jpg":
    KX + "Cryogenic%20Ball%20Valves/3-piece.jpg",
  "ball-valves/cyrogenic/84c.jpg":
    KX + "Cryogenic%20Ball%20Valves/84c.jpg",
  "ball-valves/cyrogenic/c1.jpg":
    KX + "Cryogenic%20Ball%20Valves/c1.jpg",
  "ball-valves/cyrogenic/cd3d-50.jpg":
    KX + "Cryogenic%20Ball%20Valves/cd3d-50.jpg",
  "ball-valves/cyrogenic/CG3D-10.jpg":
    KX + "Cryogenic%20Ball%20Valves/CG3D-10.jpg",
  "ball-valves/cyrogenic/series-89c.jpg":
    KX + "Cryogenic%20Ball%20Valves/series-89c.jpg",
  // same photo as KX-30M
  "ball-valves/meta-seat/multi-port.jpg":
    KX + "3-4-5-Way%20Ball%20Valves/series-30m.jpg",
  "mars series images/diverter-ball-valve/series-83d.png":
    KX + "Diverter%20Ball%20Valves/series-83d.png",
  "mars series images/diverter-ball-valve/series-88d.png":
    KX + "Diverter%20Ball%20Valves/series-88d.png",
  "mars series images/diverter-ball-valve/series-f89d.jpg":
    KX + "Diverter%20Ball%20Valves/series-f89d.jpg",
  // same photo as KX-83D
  "ball-valves/multi-port-valve/diverter.png":
    KX + "Diverter%20Ball%20Valves/series-83d.png",
  // Flanged and metal-seated batch (Dec 2026)
  "ball-valves/flanged/uni.png":
    KX + "Flanged%20Ball%20Valves/uni-actuated.png",
  "ball-valves/flanged/eco.gif":
    KX + "Flanged%20Ball%20Valves/series-93.png",
  "ball-valves/flanged/3-piece.jpg":
    KX + "Flanged%20Ball%20Valves/series-f85.jpg",
  "ball-valves/flanged/series94d.jpg":
    KX + "Flanged%20Ball%20Valves/series-94d.jpg",
  "ball-valves/flanged/series-90j.jpg":
    KX + "Flanged%20Ball%20Valves/series-90j.jpg",
  "ball-valves/flanged/series-90dj.jpg":
    KX + "Flanged%20Ball%20Valves/series-90dj.jpg",
  "ball-valves/flanged/series-91dj.jpg":
    KX + "Flanged%20Ball%20Valves/series-91dj.jpg",
  "ball-valves/flanged/series-99j.jpg":
    KX + "Flanged%20Ball%20Valves/series-99j.jpg",
  "ball-valves/flanged/series-98fa.jpg":
    KX + "Flanged%20Ball%20Valves/series-98fa.jpg",
  "ball-valves/flanged/series-98.jpg":
    KX + "Flanged%20Ball%20Valves/series-98.jpg",
  "ball-valves/flanged/series-f88.jpg":
    KX + "Flanged%20Ball%20Valves/series-f88.jpg",
  "ball-valves/flanged/series-f89.jpg":
    KX + "Flanged%20Ball%20Valves/series-f89.jpg",
  "mars series images/steam-jacketed-flanged-ball-valve/series-90j.jpg":
    KX + "Flanged%20Ball%20Valves/series-90j.jpg",
  "ball-valves/metal-seated/high-pressure/series-F306.jpg":
    KX + "Metal%20Seated%20Ball%20Valves/series-f306.jpg",
  "ball-valves/metal-seated/high-pressure/f306.jpg":
    KX + "Metal%20Seated%20Ball%20Valves/series-f306m.jpg",
  "ball-valves/metal-seated/multi-port/FM-30.jpg":
    KX + "Metal%20Seated%20Ball%20Valves/series-fm-30.jpg",
  "ball-valves/metal-seated/high-pressure/series-fm-10.jpg":
    KX + "Metal%20Seated%20Ball%20Valves/series-fm-10.jpg",
  "ball-valves/meta-seat/hp.jpg":
    KX + "Metal%20Seated%20Ball%20Valves/series-f306.jpg",
};

/** Returns the rebranded Kronox photo for an old MARS-era image URL, or the
 *  URL unchanged if that image hasn't been rebranded yet. */
export function kronoxImage<T extends string | null | undefined>(url: T): T {
  if (!url) return url;
  const i = url.indexOf(OLD_PREFIX);
  if (i < 0) return url;
  let path = url.slice(i + OLD_PREFIX.length).split("?")[0];
  try {
    path = decodeURIComponent(path);
  } catch {
    /* keep as is */
  }
  return (REBRANDED[path] ?? url) as T;
}

/** Deep-replaces old image links anywhere in an API response. */
export function rebrandImages<T>(data: T): T {
  if (typeof data === "string") return kronoxImage(data) as T;
  if (Array.isArray(data)) return data.map(rebrandImages) as T;
  if (data && typeof data === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) out[k] = rebrandImages(v);
    return out as T;
  }
  return data;
}
