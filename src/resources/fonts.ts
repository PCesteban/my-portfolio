// Every font an aesthetic can use. Each one gets its own CSS variable, and the
// aesthetic decides which variable becomes heading, body, label and code text
// (see `fonts` in aesthetics.ts). Browsers only download the fonts a page uses.
//
// To add a font: import it from next/font/google (or next/font/local), give it
// a variable here, and add it to `fontFamilies` below.
import { JetBrains_Mono } from "next/font/google";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-family-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const fontFamilies = {
  jetbrainsMono,
};

export type FontFamily = keyof typeof fontFamilies;
