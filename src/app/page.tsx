"use client";

import React from "react";
import {
  Box,
  Flex,
  Grid,
  GridItem,
  Text,
  HStack,
  Link,
  Icon,
  ClientOnly,
} from "@chakra-ui/react";
import { LuGithub, LuLinkedin, LuCopyright } from "react-icons/lu";

// Import your new components
import ProfileSection from "@/components/features/ProfileSection";
import ProjectsSection from "@/components/features/ProjectSection";
import TerminalSection from "@/components/features/TerminalSection";
import ExperienceSection from "@/components/features/ExperienceSection";
import ContactSection from "@/components/features/ContactSection";
import Footer from "@/components/features/Footer";
export default function Portfolio() {
  return (
    <Box
      minH="100vh"
      bg="#050505"
      color="white"
      p={{ base: 4, xl: 8 }}
      fontFamily="sans-serif"
      position="relative"
      overflow="hidden"
      display="flex"
      flexDirection="column"
    >
      {/* Background Ambience */}
      <Box
        position="absolute"
        top="-10%"
        left="-20%"
        w="70vw"
        h="70vw"
        bg="purple.900"
        filter="blur(180px)"
        opacity="0.3"
        zIndex="0"
      />
      <Box
        position="absolute"
        bottom="-10%"
        right="-10%"
        w="40vw"
        h="40vw"
        bg="blue.900"
        filter="blur(160px)"
        opacity="0.15"
        zIndex="0"
      />
      <Box
        position="absolute"
        inset="0"
        zIndex="0"
        opacity="0.04"
        background="url('https://grainy-gradients.vercel.app/noise.svg')"
      />

      <ClientOnly>
        <Grid
          // Grid Layout Props
          flex={1}
          templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }}
          templateRows={{ base: "auto", lg: "repeat(12, 1fr)" }}
          gap={{ base: 4, lg: 4 }}
          position="relative"
          zIndex="1"
          // Container Constraints (The Fix)
          w="full"
          maxW="1600px" // Stops resizing at a pleasant width
          mx="auto" // Centers horizontally
          alignSelf="center" // Centers vertically if screen is taller than content
        >
          {/* 1. PROFILE (10 rows) */}
          <GridItem colSpan={{ base: 1, lg: 3 }} rowSpan={{ base: 1, lg: 10 }}>
            <ProfileSection />
          </GridItem>

          {/* 2. PROJECTS (5 rows) */}
          <GridItem colSpan={{ base: 1, lg: 6 }} rowSpan={{ base: 1, lg: 5 }}>
            <ProjectsSection />
          </GridItem>

          {/* 3. TERMINAL (5 rows) */}
          <GridItem colSpan={{ base: 1, lg: 3 }} rowSpan={{ base: 1, lg: 5 }}>
            <TerminalSection />
          </GridItem>

          {/* 4. EXPERIENCE (5 rows) */}
          <GridItem colSpan={{ base: 1, lg: 6 }} rowSpan={{ base: 1, lg: 5 }}>
            <ExperienceSection />
          </GridItem>

          {/* 5. CONTACT (5 rows) */}
          <GridItem colSpan={{ base: 1, lg: 3 }} rowSpan={{ base: 1, lg: 5 }}>
            <ContactSection />
          </GridItem>

          {/* 6. FOOTER (Remaining 2 rows) */}
          <GridItem colSpan={{ base: 1, lg: 12 }} rowSpan={{ base: 1, lg: 2 }}>
            <Footer />
          </GridItem>
        </Grid>
      </ClientOnly>

      <style jsx global>{`
        .cursor-blink {
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
        ::-webkit-scrollbar {
          width: 0px;
          background: transparent;
        }
      `}</style>
    </Box>
  );
}
