"use client";

import React from "react";
import { Text, Timeline, HStack, Badge, Box } from "@chakra-ui/react";
import { LuBriefcase } from "react-icons/lu";
import GlassCard from "@/components/ui/GlassCard";
import { RESUME_DATA } from "@/data/resume";

export default function ExperienceSection() {
  const { experience } = RESUME_DATA;

  return (
    <GlassCard
      title="Work History"
      flex="1"
      display="flex"
      flexDirection="column"
    >
      <Timeline.Root
        display="flex"
        flexDirection="column"
        height="full"
        width="full"
        flex="1"
      >
        {experience.map((job, i) => (
          <Timeline.Item key={i} flex="1" display="flex" minH="0">
            <Timeline.Connector>
              <Timeline.Separator />
              <Timeline.Indicator>
                <LuBriefcase />
              </Timeline.Indicator>
            </Timeline.Connector>
            <Timeline.Content
              pb={i === experience.length - 1 ? 0 : 4}
              display="flex"
              flexDirection="column"
              justifyContent="center"
              flex="1"
            >
              <Box>
                <Timeline.Title
                  fontWeight="bold"
                  fontSize="md"
                  color="whiteAlpha.900"
                  lineHeight="tight"
                >
                  {job.role}
                </Timeline.Title>
                <Timeline.Description
                  color="purple.300"
                  fontSize="xs"
                  fontWeight="medium"
                  mb={1}
                >
                  {job.company} • {job.time}
                </Timeline.Description>
                <Text
                  textStyle="sm"
                  color="whiteAlpha.700"
                  lineClamp={2}
                  mb={2}
                >
                  {job.desc}
                </Text>
                <HStack gap={2} wrap="wrap">
                  {job.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      color="whiteAlpha.600"
                      borderColor="whiteAlpha.200"
                      fontSize="xs"
                      px={1.5}
                    >
                      {tech}
                    </Badge>
                  ))}
                </HStack>
              </Box>
            </Timeline.Content>
          </Timeline.Item>
        ))}
      </Timeline.Root>
    </GlassCard>
  );
}
