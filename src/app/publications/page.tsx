import { Column, Heading, Meta, Row, Schema, SmartLink, Tag, Text } from "@once-ui-system/core";
import { notFound } from "next/navigation";
import { baseURL, person, publications } from "@/resources";
import { isRouteEnabled } from "@/utils/routes";
import { canonicalAlternates } from "@/utils/seo";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: publications.title,
    description: publications.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(publications.title)}`,
    path: publications.path,
    alternates: canonicalAlternates(publications.path),
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

function getPublicationTypeLabel(
  type: "preprint" | "book-chapter" | "conference" | "journal",
): string {
  switch (type) {
    case "preprint":
      return "Preprint";
    case "book-chapter":
      return "Book Chapter";
    case "conference":
      return "Conference";
    case "journal":
      return "Journal";
  }
}

export default function Publications() {
  if (!isRouteEnabled("/publications")) notFound();

  return (
    <Column maxWidth="m" paddingY="12" gap="32">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={publications.path}
        title={publications.title}
        description={publications.description}
        image={`/api/og/generate?title=${encodeURIComponent(publications.title)}`}
        author={{
          name: person.name,
          url: baseURL,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column gap="8" paddingTop="24">
        <Heading as="h1" textVariant="display-strong-s">
          {publications.label}
        </Heading>
        <Text textVariant="body-default-l" onBackground="neutral-weak">
          Preprints, conference papers, and book chapters
        </Text>
      </Column>
      <Column fillWidth gap="16">
        {publications.items.map((pub) => (
          <Column
            key={pub.doi || pub.title}
            fillWidth
            padding="l"
            gap="12"
            background="surface"
            border="neutral-alpha-weak"
            radius="m"
          >
            <Row fillWidth horizontal="between" vertical="start" gap="16" wrap>
              <Column flex={1} gap="8">
                {pub.doi ? (
                  <SmartLink href={pub.doi}>
                    <Text textVariant="heading-strong-l">{pub.title}</Text>
                  </SmartLink>
                ) : (
                  <Text textVariant="heading-strong-l">{pub.title}</Text>
                )}
                <Text textVariant="body-default-s" onBackground="neutral-weak">
                  {pub.authors.join(", ")}
                </Text>
              </Column>
              <Row gap="8" vertical="center">
                <Tag size="m">{pub.year}</Tag>
                <Tag size="m">{getPublicationTypeLabel(pub.type)}</Tag>
              </Row>
            </Row>
            <Text textVariant="body-default-s" onBackground="neutral-weak">
              {pub.venue}
            </Text>
            {(pub.doi || pub.code) && (
              <Row gap="16" wrap vertical="center">
                {pub.doi && (
                  <SmartLink href={pub.doi} suffixIcon="arrowUpRightFromSquare">
                    <Text textVariant="label-default-s" onBackground="brand-weak">
                      View paper
                    </Text>
                  </SmartLink>
                )}
                {pub.code && (
                  <SmartLink href={pub.code} suffixIcon="arrowUpRightFromSquare">
                    <Text textVariant="label-default-s" onBackground="brand-weak">
                      Code
                    </Text>
                  </SmartLink>
                )}
              </Row>
            )}
          </Column>
        ))}
      </Column>
    </Column>
  );
}
