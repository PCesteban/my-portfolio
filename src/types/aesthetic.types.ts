import type { FontFamily } from "@/resources/fonts";
import type { EffectsConfig, StyleConfig } from "./config.types";

/** Hero at the top of the home page. */
export type HeroVariant =
  /** Oversized headline set flush left, with a status line and meta row. */
  "statement";

/** How projects are listed on the home page. */
export type WorkVariant =
  /** Numbered rows; hovering a row previews its cover next to the cursor. */
  "index";

/** How blog posts are listed on the home page. */
export type PostsVariant =
  /** Dated rows, like a table of contents. */
  "list";

/** How the gallery appears on the home page. */
export type GalleryVariant =
  /** Photos drifting past in a strip that slows down on hover. */
  "marquee";

/** One block of the home page. Order in the array is order on the page. */
export type HomeSection =
  | { type: "hero"; variant: HeroVariant }
  /** `range` picks projects by position, newest first: [1, 1] is the newest only. */
  | { type: "work"; variant: WorkVariant; range?: [number, number?] }
  | { type: "posts"; variant: PostsVariant; range?: [number, number?] }
  /** A list of publications from `publications.items` (content.tsx). */
  | { type: "publications"; limit?: number }
  /** Photos from `gallery.images` (content.tsx). `count` caps how many, in gallery order. */
  | { type: "gallery"; variant: GalleryVariant; count?: number }
  | { type: "newsletter" };

/** The page background behind every route. */
export type AestheticBackground = {
  /** Gradient, dots, grid and lines, as in Once UI's Background component. */
  pattern?: Partial<EffectsConfig>;
  /** An animated layer on top of the pattern. */
  fx?: "particles";
};

/**
 * A complete look: colors and shapes, fonts, background and home page layout.
 * Copy one of the presets in aesthetics.ts to make your own.
 */
export type Aesthetic = {
  label: string;
  description: string;
  /** Once UI theme settings. `style` in once-ui.config.ts overrides these. */
  style: Omit<StyleConfig, "theme">;
  /** Which font from fonts.ts each kind of text uses. */
  fonts: {
    heading: FontFamily;
    body: FontFamily;
    label: FontFamily;
    code: FontFamily;
  };
  /** Extra CSS custom properties, e.g. Once UI's font size or weight tokens. */
  vars?: Record<`--${string}`, string>;
  /** Extra CSS rules, applied only while this aesthetic is in use. */
  css?: string;
  background: AestheticBackground;
  home: HomeSection[];
};
