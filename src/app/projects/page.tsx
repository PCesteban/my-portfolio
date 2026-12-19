import { Projects } from "@/components/work/Projects";
import { baseURL, person, work } from "@/resources";
import { isRouteEnabled } from "@/utils/routes";
import { canonicalAlternates } from "@/utils/seo";
import { getPosts } from "@/utils/utils";
import { Column, Heading, Icon, Meta, Schema, Text } from "@once-ui-system/core";
import { notFound } from "next/navigation";

export async function generateMetadata() {
  const metadata = Meta.generate({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
    path: work.path,
    alternates: canonicalAlternates(work.path),
  });
  return { ...metadata, alternates: { canonical: metadata.openGraph.url } };
}

export default function ProjectsPage() {
  if (!isRouteEnabled("/projects")) notFound();
  const allProjects = getPosts(["src", "app", "projects", "projects"]);

  if (allProjects.length === 0) {
    return (
      <Column
        maxWidth="m"
        paddingY="xl"
        horizontal="center"
        vertical="center"
        gap="l"
        style={{ minHeight: "60vh" }}
      >
        <Schema
          as="webPage"
          baseURL={baseURL}
          path={work.path}
          title={work.title}
          description={work.description}
          image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
          author={{
            name: person.name,
            url: baseURL,
            image: `${baseURL}${person.avatar}`,
          }}
        />
        <Icon name="rocket" size="xl" onBackground="brand-weak" />
        <Heading textVariant="display-strong-l" align="center">
          Building cool stuff...
        </Heading>
        <Text textVariant="body-default-l" onBackground="neutral-weak" align="center">
          Currently too busy running quantum circuits to document them properly.
        </Text>
        <Text textVariant="body-default-m" onBackground="neutral-weak" align="center">
          Projects coming soon!
        </Text>
      </Column>
    );
  }

  return (
    <Column maxWidth="m" paddingY="12" gap="32">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: baseURL,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column gap="8" paddingTop="24">
        <Heading as="h1" textVariant="display-strong-s">
          {work.label}
        </Heading>
        <Text textVariant="body-default-l" onBackground="neutral-weak">
          Selected research code and open-source repositories
        </Text>
      </Column>
      <Projects />
    </Column>
  );
}
