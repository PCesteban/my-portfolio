import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import classNames from "classnames";
import type { Viewport } from "next";

import { BackToTop, Footer, Header, Providers, RouteGuard } from "@/components";
import { ServerRendered } from "@/components/ServerRendered";
import { AestheticBackground } from "@/components/aesthetic/AestheticBackground";
import { AestheticStyles } from "@/components/aesthetic/AestheticStyles";
import { NavigationProgress } from "@/components/motion";
import { SiteSchema } from "@/components/seo";
import {
  aesthetic,
  baseURL,
  dataStyle,
  features,
  fontFamilies,
  home,
  person,
  style,
} from "@/resources";
import { buildSearchIndex } from "@/utils/searchIndex";
import { Column, Flex, Meta, ThemeInit } from "@once-ui-system/core";

// Runs right after Once UI's ThemeInit, which paints the configured theme and style first.
function themeInitExtras() {
  const parts: string[] = [];

  // Once UI's ThemeProvider follows the device when no theme is saved, which would undo a light
  // or dark default on hydration. Saving the default as the visitor's choice keeps it, and the
  // theme switcher still changes it.
  if (style.theme !== "system") {
    parts.push(`if (!localStorage.getItem('data-theme')) {
      localStorage.setItem('data-theme', ${JSON.stringify(style.theme)});
    }`);
  }

  // Clear any style keys left over from an earlier aesthetic preview so Once UI's
  // ThemeInit/ThemeProvider cannot override the configured aesthetic.
  const configuredStyle = {
    brand: style.brand,
    accent: style.accent,
    neutral: style.neutral,
    solid: style.solid,
    "solid-style": style.solidStyle,
    border: style.border,
    surface: style.surface,
    transition: style.transition,
    scaling: style.scaling,
  };
  parts.push(`localStorage.removeItem('data-aesthetic');
  const configured = ${JSON.stringify(configuredStyle)};
  Object.entries(configured).forEach(([key, value]) => {
    localStorage.removeItem('data-' + key);
    root.setAttribute('data-' + key, value);
  });`);

  if (!parts.length) return null;
  return `(function() {
  try {
    const root = document.documentElement;
    ${parts.join("\n    ")}
  } catch (e) {}
})();`;
}

export async function generateMetadata() {
  return {
    ...Meta.generate({
      title: home.title,
      description: home.description,
      baseURL: baseURL,
      path: home.path,
      image: home.image,
    }),
    // Optional: verify the site in Google Search Console (see .env.example)
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
      : {}),
  };
}

// viewport-fit=cover lets the bottom menu sit above the home indicator
// (see Header.module.scss) instead of the browser letterboxing the page.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initScript = themeInitExtras();

  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang={person.locale ?? "en"}
      dir={/^(ar|he|fa|ur)\b/i.test(person.locale ?? "") ? "rtl" : "ltr"}
      data-aesthetic={aesthetic}
      fillWidth
      className={classNames(Object.values(fontFamilies).map((font) => font.variable))}
    >
      <head>
        <AestheticStyles />
        <SiteSchema />
        {/* Their server copy runs before the first paint; see ServerRendered */}
        <ServerRendered>
          <ThemeInit config={style} dataStyle={dataStyle} />
          {initScript && (
            <script
              id="theme-init-extras"
              // biome-ignore lint/security/noDangerouslySetInnerHtml: runs before the first paint; the payload is our own config
              dangerouslySetInnerHTML={{ __html: initScript }}
            />
          )}
        </ServerRendered>
      </head>
      <Providers locale={person.locale ?? "en"}>
        <Column
          suppressHydrationWarning
          as="body"
          background="page"
          fillWidth
          style={{ minHeight: "100vh" }}
          margin="0"
          padding="0"
          horizontal="center"
        >
          <AestheticBackground />
          {(features.navigationProgress ?? true) && <NavigationProgress />}
          <Flex fillWidth minHeight="16" s={{ hide: true }} />
          <Header searchEntries={(features.search ?? true) ? buildSearchIndex() : undefined} />
          <Flex as="main" zIndex={0} fillWidth padding="l" horizontal="center" flex={1}>
            <Flex horizontal="center" fillWidth minHeight="0">
              <RouteGuard>{children}</RouteGuard>
            </Flex>
          </Flex>
          <Footer />
          {(features.backToTop ?? true) && <BackToTop />}
        </Column>
      </Providers>
    </Flex>
  );
}
