// Aesthetics: complete looks for the portfolio. Pick one with `aesthetic` in
// once-ui.config.ts, or copy a preset below and change it to make your own.
//
// An aesthetic sets the Once UI theme (colors, corners, surfaces), the fonts,
// the page background and which sections the home page shows, in which variant.
import type { Aesthetic } from "@/types";

const terminal: Aesthetic = {
  label: "Terminal",
  description: "A developer's home: monospace everything, phosphor green, live particles.",
  style: {
    neutral: "slate",
    brand: "emerald",
    accent: "green",
    solid: "color",
    solidStyle: "flat",
    border: "sharp",
    surface: "filled",
    transition: "micro",
    scaling: "100",
  },
  fonts: {
    heading: "jetbrainsMono",
    body: "jetbrainsMono",
    label: "jetbrainsMono",
    code: "jetbrainsMono",
  },
  vars: {
    "--font-size-display-multiplier": "0.85",
    "--font-size-heading-multiplier": "0.88",
    "--font-size-body-multiplier": "0.88",
    "--font-size-label-multiplier": "0.9",
  },
  background: {
    pattern: {
      mask: { cursor: false, x: 50, y: 0, radius: 100 },
      lines: {
        display: true,
        opacity: 100,
        color: "neutral-alpha-weak",
        size: "4",
        thickness: 1,
        angle: 0,
      },
    },
    fx: "particles",
  },
  home: [
    { type: "hero", variant: "statement" },
    { type: "work", variant: "index" },
    { type: "posts", variant: "list", range: [1, 4] },
    { type: "newsletter" },
  ],
};

export const aesthetics = { terminal };

export type AestheticName = keyof typeof aesthetics;
