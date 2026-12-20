import { Newsletter } from "@/components";
import { type AestheticName, aesthetic, aesthetics, homeSections } from "@/resources";
import type { HomeSection } from "@/types";
import { galleryIsPublic } from "@/utils/gallerySeo";
import { isRouteEnabled } from "@/utils/routes";
import { GalleryMarquee } from "./GalleryMarquee";
import { HeroStatement } from "./HeroStatement";
import { PostsList } from "./PostsList";
import { PublicationsList } from "./PublicationsList";
import { WorkIndex } from "./WorkIndex";

function Section({ section }: { section: HomeSection }) {
  switch (section.type) {
    case "hero":
      return <HeroStatement />;
    case "work":
      return <WorkIndex range={section.range} />;
    case "posts":
      return <PostsList range={section.range} />;
    case "publications":
      return <PublicationsList limit={section.limit} />;
    case "gallery":
      return <GalleryMarquee count={section.count} />;
    case "newsletter":
      return <Newsletter />;
  }
}

// Sections that list posts, projects, or publications link to their respective routes,
// so they leave the home page when disabled. The gallery strip leaves while not public.
function linksToEnabledRoute(section: HomeSection) {
  if (section.type === "work") return isRouteEnabled("/projects");
  if (section.type === "posts") return isRouteEnabled("/blog");
  if (section.type === "publications") return isRouteEnabled("/publications");
  if (section.type === "gallery") return galleryIsPublic();
  return true;
}

function sectionsFor(name: AestheticName): HomeSection[] {
  const sections = homeSections.length > 0 ? homeSections : aesthetics[name].home;
  return sections.filter(linksToEnabledRoute);
}

export function HomeSections() {
  return sectionsFor(aesthetic).map((section) => (
    <Section key={JSON.stringify(section)} section={section} />
  ));
}
