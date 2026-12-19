import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person, seo } from "@/resources";
import { galleryIsPublic, galleryStructuredData, jsonLd } from "@/utils/gallerySeo";
import { getImageDimensions } from "@/utils/imageDimensions";
import { isRouteEnabled } from "@/utils/routes";
import { canonicalAlternates } from "@/utils/seo";
import { Column, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import { notFound } from "next/navigation";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: gallery.title,
    description: gallery.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
    path: gallery.path,
    alternates: canonicalAlternates(gallery.path),
  });
  // Meta.generate writes a canonical only alongside language alternates.
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default async function Gallery() {
  if (!isRouteEnabled("/gallery")) notFound();

  const structuredData =
    seo.galleryStructuredData && galleryIsPublic() ? await galleryStructuredData() : null;
  // Read from the files at build time, so photos lay out and open at their real proportions
  const dimensions = await getImageDimensions(gallery.images.map((image) => image.src));

  return (
    <Column maxWidth="l" paddingY="12" gap="32">
      {structuredData && (
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by jsonLd()
          dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }}
        />
      )}
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={gallery.path}
        image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${gallery.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column gap="8" paddingTop="24">
        <Heading as="h1" textVariant="display-strong-s">
          {gallery.label}
        </Heading>
        <Text textVariant="body-default-l" onBackground="neutral-weak">
          Memories from my point of view
        </Text>
      </Column>
      <GalleryView dimensions={dimensions} />
    </Column>
  );
}
