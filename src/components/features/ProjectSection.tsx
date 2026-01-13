"use client";

import React from "react";
import {
  Box,
  Text,
  HStack,
  Card,
  Badge,
  Icon,
  Link as ChakraLink,
  AspectRatio,
  Flex,
  Stack,
  Image,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { LuArrowUpRight, LuExternalLink } from "react-icons/lu";
import GlassCard from "@/components/ui/GlassCard";
import { glassSubtleStyles } from "@/theme/glassStyles";
import { RESUME_DATA } from "@/data/resume";
import { useTerminalStore } from "@/store/terminalStore";

export default function ProjectsSection() {
  const { projects } = RESUME_DATA;
  const addLog = useTerminalStore((state) => state.addLog);

  const handleProjectClick = (title: string) => {
    addLog("ui", `> [USER] Clicked project: ${title}`);
    addLog("sys", `> [NAV] Opening external link...`);
  };

  return (
    <GlassCard title="Projects" flex="1" display="flex" flexDirection="column">
      <Stack gap={4} width="full" height="full" align="stretch" flex="1">
        {projects.map((project, i) => (
          <Card.Root
            key={i}
            css={glassSubtleStyles}
            flex="1"
            minH="0"
            overflow="hidden"
            transition="all 0.3s ease"
            _hover={{
              borderColor: "purple.500/30",
              bg: "whiteAlpha.50",
            }}
          >
            <Flex h="full">
              <AspectRatio
                ratio={4 / 3}
                w={{ base: "80px", sm: "112px" }}
                h="full"
                flexShrink={0}
                borderRight="1px solid"
                borderColor="whiteAlpha.100"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  objectFit="cover"
                  filter="grayscale(60%) contrast(110%) brightness(0.8)"
                  transition="all 0.4s ease"
                  _hover={{
                    filter: "grayscale(0%) contrast(100%) brightness(1)",
                    transform: "scale(1.05)",
                  }}
                />
              </AspectRatio>

              <Card.Body
                p={3}
                display="flex"
                flexDirection="column"
                justifyContent="center"
                flex="1"
              >
                <Box mb={1}>
                  <HStack justify="space-between" mb={1}>
                    <Text
                      fontWeight="bold"
                      fontSize="md"
                      color="white"
                      lineClamp={1}
                    >
                      {project.title}
                    </Text>
                    <Badge
                      size="xs"
                      colorPalette={
                        project.status === "Live" ? "green" : "purple"
                      }
                      variant="solid"
                    >
                      {project.status}
                    </Badge>
                  </HStack>
                  <Text fontSize="sm" color="whiteAlpha.700" lineClamp={2}>
                    {project.desc}
                  </Text>
                </Box>

                <ChakraLink
                  asChild
                  color="purple.300"
                  fontSize="xs"
                  fontWeight="semibold"
                  onClick={() => handleProjectClick(project.title)}
                  _hover={{ color: "purple.200", textDecoration: "none" }}
                >
                  <NextLink href={project.link} target="_blank">
                    <Flex align="center" gap={1.5}>
                      View Project <Icon as={LuExternalLink} boxSize={3} />
                    </Flex>
                  </NextLink>
                </ChakraLink>
              </Card.Body>
            </Flex>
          </Card.Root>
        ))}
      </Stack>
    </GlassCard>
  );
}
