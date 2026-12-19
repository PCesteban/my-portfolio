import { Card, Column, Line, Row, Text } from "@once-ui-system/core";
import { publications } from "@/resources";
import { SectionHeader } from "./SectionHeader";

function formatType(type: "preprint" | "book-chapter" | "conference" | "journal") {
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

interface PublicationsListProps {
  limit?: number;
}

export function PublicationsList({ limit = 4 }: PublicationsListProps) {
  const items = publications.items.slice(0, limit);
  if (items.length === 0) return null;

  return (
    <Column fillWidth gap="16">
      <SectionHeader
        title="Publications"
        link={{ href: publications.path, label: "All publications" }}
      />
      <Column fillWidth as="ul">
        {items.map((pub, index) => (
          <Column as="li" key={pub.doi || pub.title} fillWidth>
            {index > 0 && <Line />}
            <Card
              href={pub.doi || publications.path}
              fillWidth
              direction="row"
              vertical="center"
              gap="24"
              paddingY="16"
              paddingX="16"
              radius="m"
              background="transparent"
              border="transparent"
              s={{ direction: "column", horizontal: "start", gap: "8", paddingX: "8" }}
            >
              <Row minWidth="3.5rem">
                <Text textVariant="label-default-s" onBackground="neutral-weak">
                  {pub.year}
                </Text>
              </Row>
              <Column flex={1} gap="4">
                <Text textVariant="heading-default-m" wrap="balance">
                  {pub.title}
                </Text>
                <Text textVariant="body-default-s" onBackground="neutral-weak">
                  {pub.venue}
                </Text>
              </Column>
              <Row s={{ hide: true }}>
                <Text textVariant="label-default-s" onBackground="neutral-weak">
                  {formatType(pub.type)}
                </Text>
              </Row>
            </Card>
          </Column>
        ))}
      </Column>
    </Column>
  );
}
