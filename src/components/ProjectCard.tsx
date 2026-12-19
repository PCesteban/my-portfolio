"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  SmartLink,
  Text,
} from "@once-ui-system/core";

interface ProjectCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  /** Whether the project has a case study page to link to. */
  hasContent: boolean;
  description: string;
  avatars: { src: string; "aria-label"?: string }[];
  link: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  hasContent,
  description,
  avatars,
  link,
}) => {
  const hasImages = images.length > 0;
  const linkLabel = link.includes("github.com") ? "GitHub" : "View project";

  if (!hasImages) {
    return (
      <Column
        fillWidth
        padding="l"
        gap="12"
        background="surface"
        border="neutral-alpha-weak"
        radius="m"
      >
        {title && (
          <SmartLink href={hasContent ? href : link}>
            <Heading as="h2" wrap="balance" textVariant="heading-strong-l" data-exclude-nav>
              {title}
            </Heading>
          </SmartLink>
        )}
        {description?.trim() && (
          <Text wrap="pretty" textVariant="body-default-s" onBackground="neutral-weak">
            {description}
          </Text>
        )}
        <Flex gap="16" wrap paddingTop="4">
          {hasContent && (
            <SmartLink
              suffixIcon="arrowRight"
              style={{ margin: "0", width: "fit-content" }}
              href={href}
            >
              <Text textVariant="label-default-s" onBackground="brand-weak">
                Read overview
              </Text>
            </SmartLink>
          )}
          {link && (
            <SmartLink
              suffixIcon="arrowUpRightFromSquare"
              style={{ margin: "0", width: "fit-content" }}
              href={link}
            >
              <Text textVariant="label-default-s" onBackground="brand-weak">
                {linkLabel}
              </Text>
            </SmartLink>
          )}
        </Flex>
      </Column>
    );
  }

  return (
    <Column fillWidth gap="m">
      <Carousel
        sizes="(max-width: 960px) 100vw, 960px"
        items={images.map((image) => ({
          slide: image,
          alt: title,
        }))}
      />
      <Flex
        s={{ direction: "column" }}
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap="l"
      >
        {title && (
          <Flex flex={5}>
            {/* A card title, not a section of the page: keep it out of "On this page" */}
            <Heading as="h2" wrap="balance" textVariant="heading-strong-xl" data-exclude-nav>
              {title}
            </Heading>
          </Flex>
        )}
        {(avatars?.length > 0 || description?.trim() || hasContent) && (
          <Column flex={7} gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" textVariant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}
            <Flex gap="24" wrap>
              {hasContent && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                >
                  <Text textVariant="body-default-s">Read overview</Text>
                </SmartLink>
              )}
              {link && (
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text textVariant="body-default-s">{linkLabel}</Text>
                </SmartLink>
              )}
            </Flex>
          </Column>
        )}
      </Flex>
    </Column>
  );
};
