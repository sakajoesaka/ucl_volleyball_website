"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { moustache, pumpkin, type Sprite } from "@/components/PixelArt";

// The volleyball cursor itself is plain CSS (see "Volleyball cursor" in app/globals.css), so the
// computer draws it and it never lags behind the mouse. This only swaps in a pixel picture on
// the themed event pages, with its width in pixels (normal and over links and buttons).
const PAGE_CURSORS: Record<string, { sprite: Sprite; width: number; hoverWidth: number }> = {
  "/events/movember": { sprite: moustache(), width: 26, hoverWidth: 32 },
  "/events/halloween": { sprite: pumpkin, width: 24, hoverWidth: 32 },
};

export function VolleyballCursor() {
  const themed = PAGE_CURSORS[usePathname()];

  useEffect(() => {
    if (!themed) return;
    const style = document.documentElement.style;
    style.setProperty("--cursor", spriteCursor(themed.sprite, themed.width));
    style.setProperty("--cursor-hover", spriteCursor(themed.sprite, themed.hoverWidth));
    return () => {
      style.removeProperty("--cursor");
      style.removeProperty("--cursor-hover");
    };
  }, [themed]);

  return null;
}

// Draws a sprite as a small SVG cursor image, outlined in white so it shows on any colour.
// Cursors are kept to 32px or less, the largest size browsers reliably allow.
function spriteCursor(sprite: Sprite, width: number) {
  const cols = sprite.rows[0].length;
  const rows = sprite.rows.length;
  const pad = 1;
  const w = cols + pad * 2;
  const h = rows + pad * 2;
  const outline: string[] = [];
  const fill: string[] = [];
  sprite.rows.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === ".") return;
      outline.push(`<rect x="${x + pad - 0.6}" y="${y + pad - 0.6}" width="2.2" height="2.2"/>`);
      fill.push(`<rect x="${x + pad}" y="${y + pad}" width="1.02" height="1.02" fill="${sprite.palette[ch]}"/>`);
    }),
  );
  const px = Math.min(width, 32);
  const py = Math.min(32, Math.round((px * h) / w));
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${px}" height="${py}" shape-rendering="crispEdges">` +
    `<g fill="#fff">${outline.join("")}</g>${fill.join("")}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${Math.round(px / 2)} ${Math.round(py / 2)}`;
}
