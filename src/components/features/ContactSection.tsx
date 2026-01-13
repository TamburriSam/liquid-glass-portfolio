"use client";

import React from "react";
import { Box, Heading, Text, Button, Icon } from "@chakra-ui/react";
import { LuMousePointer2, LuMail } from "react-icons/lu";
import GlassCard from "@/components/ui/GlassCard";
import { RESUME_DATA } from "@/data/resume";
import { useTerminalStore } from "@/store/terminalStore";

export default function ContactSection() {
  const { contact } = RESUME_DATA.config;
  const runTrace = useTerminalStore((state) => state.runTrace);
  const contactEmail = "TamburriSam@gmail.com";

  return (
    <GlassCard variant="gradient" scrollable={false}>
      {/* Decorative Blur*/}
      <Box
        position="absolute"
        top="-30%"
        right="-30%"
        w="200px"
        h="200px"
        bg="purple.500"
        filter="blur(100px)"
        opacity="0.3"
        pointerEvents="none"
      />

      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        textAlign="center"
        gap={8}
        h="full"
      >
        <Icon
          as={LuMousePointer2}
          boxSize={10}
          color="purple.300"
          transform="rotate(-15deg)"
          filter="drop-shadow(0 0 10px rgba(183, 148, 244, 0.5))"
        />
        <Box>
          <Heading size="xl" mb={3} lineHeight="shorter" color="white">
            {contact.heading}
          </Heading>
          <Text fontSize="md" color="whiteAlpha.800" lineHeight="1.6">
            {contact.subheading}
          </Text>
        </Box>

        <Button
          asChild
          size="lg"
          colorPalette="purple"
          variant="solid"
          w="full"
          onClick={() => runTrace("contact")}
        >
          <a href={`mailto:${contactEmail}`}>
            <Icon as={LuMail} mr={2} />
            {contact.buttonText}
          </a>
        </Button>
      </Box>
    </GlassCard>
  );
}
