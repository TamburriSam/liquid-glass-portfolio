"use client";

import React from "react";
import { Box, Grid, GridItem, ClientOnly, VStack } from "@chakra-ui/react";
import ProfileSection from "@/components/features/ProfileSection";
import ProjectsSection from "@/components/features/ProjectSection";
import TerminalSection from "@/components/features/terminal/TerminalSection";
import ExperienceSection from "@/components/features/ExperienceSection";
import ContactSection from "@/components/features/ContactSection";
import Footer from "@/components/features/Footer";
import Background from "@/components/ui/Background";

export default function Portfolio() {
  return (
    <Box
      minH="100dvh"
      p={{ base: 4, md: 8 }}
      position="relative"
      display="flex"
      flexDirection="column"
    >
      <Background />
      <ClientOnly>
        <Grid
          maxW="1400px"
          mx="auto"
          gap={8}
          flex="1"
          width="full"
          templateColumns={{
            base: "1fr",
            lg: "repeat(auto-fit, minmax(350px, 1fr))",
            xl: "1fr 2fr 1fr",
          }}
          gridTemplateRows={{
            base: "auto",
            xl: "1fr auto",
          }}
        >
          <GridItem gridColumn={{ lg: "span 1" }}>
            <ProfileSection />
          </GridItem>

          <GridItem gridColumn={{ lg: "span 1", xl: "2" }} h="full">
            <VStack gap={8} h="full" align="stretch">
              <ProjectsSection />
              <ExperienceSection />
            </VStack>
          </GridItem>

          <GridItem gridColumn={{ lg: "span 1" }} h="full">
            <VStack gap={8} h="full" align="stretch">
              <TerminalSection />
              <ContactSection />
            </VStack>
          </GridItem>

          <GridItem gridColumn="1 / -1" mt="auto">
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
