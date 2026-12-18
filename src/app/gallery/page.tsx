import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person, seo } from "@/resources";
import { galleryIsPublic, galleryStructuredData, jsonLd } from "@/utils/gallerySeo";
import { getImageDimensions } from "@/utils/imageDimensions";
import { isRouteEnabled } from "@/utils/routes";
import { canonicalAlternates } from "@/utils/seo";
import { Column, Heading, Icon, Meta, Row, Schema, Text } from "@once-ui-system/core";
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
    <Column maxWidth="l" paddingY="l" gap="xl">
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
      <Column horizontal="center" gap="m">
        <Row gap="m" vertical="center">
          <Icon name="camera" size="l" onBackground="brand-weak" />
          <Heading variant="display-strong-l" align="center">
            {gallery.label}
          </Heading>
        </Row>
        <Text variant="body-default-l" onBackground="neutral-weak" align="center">
          A collection of moments captured through my lens
        </Text>
      </Column>
      <GalleryView dimensions={dimensions} />
    </Column>
  );
}
