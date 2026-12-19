import { Fragment } from "react";
import {
  Avatar,
  Button,
  Column,
  Heading,
  IconButton,
  Line,
  Row,
  StatusIndicator,
  Text,
} from "@once-ui-system/core";
import { about, home, person, publications, routes, social } from "@/resources";

export function HeroStatement() {
  const essentialSocial = social.filter((item) => item.essential && item.link);

  return (
    <Column fillWidth gap="32" paddingTop="24" s={{ paddingTop: "12", gap: "24" }}>
      <Row
        fillWidth
        gap="32"
        vertical="start"
        s={{ direction: "column", horizontal: "start", gap: "20" }}
      >
        <Avatar src={person.avatar} size="xl" unoptimized aria-label={person.name} />
        <Column flex={1} gap="16">
          <Column gap="4">
            <Heading as="h1" textVariant="display-strong-s">
              {person.name}
            </Heading>
            <Row
              wrap
              gap="8"
              vertical="center"
              textVariant="body-default-m"
              onBackground="brand-weak"
            >
              {home.availability && (
                <>
                  <Row gap="8" vertical="center" onBackground="neutral-strong">
                    <StatusIndicator pulse tone="success" size="s" aria-hidden />
                    {home.availability}
                  </Row>
                  <Text aria-hidden>/</Text>
                </>
              )}
              {person.role}
            </Row>
          </Column>

          <Text textVariant="body-default-m" onBackground="neutral-weak" wrap="pretty">
            {home.subline}
          </Text>

          <Row gap="8" wrap vertical="center" paddingTop="4">
            {routes["/about"] && (
              <Button href={about.path} variant="secondary" size="s" weight="default" arrowIcon>
                About
              </Button>
            )}
            {routes["/publications"] && (
              <Button
                href={publications.path}
                variant="secondary"
                size="s"
                weight="default"
                arrowIcon
              >
                Publications
              </Button>
            )}
            {essentialSocial.length > 0 && (
              <>
                <Row s={{ hide: true }} vertical="center">
                  <Line vert height="20" background="neutral-alpha-medium" />
                </Row>
                {essentialSocial.map((item) => (
                  <Fragment key={item.name}>
                    <Row s={{ hide: true }}>
                      <Button
                        href={item.link}
                        prefixIcon={item.icon}
                        variant="tertiary"
                        size="s"
                        weight="default"
                        label={item.name}
                      />
                    </Row>
                    <Row hide s={{ hide: false }}>
                      <IconButton
                        href={item.link}
                        icon={item.icon}
                        variant="tertiary"
                        size="m"
                        aria-label={item.name}
                      />
                    </Row>
                  </Fragment>
                ))}
              </>
            )}
          </Row>
        </Column>
      </Row>

      <Line />
    </Column>
  );
}
