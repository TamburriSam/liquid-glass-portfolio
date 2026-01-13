"use client";

import { Box } from "@chakra-ui/react";

export default function SkipNavLink() {
  return (
    <Box
      as="a"
      href="#main-content"
      position="absolute"
      top="-100%"
      left={4}
      bg="purple.500"
      color="white"
      px={4}
      py={2}
      zIndex="popover"
      fontWeight="bold"
      borderRadius="md"
      border="2px solid white"
      transition="top 0.2s"
      _focus={{
        top: 4,
        outline: "none",
        boxShadow: "0 0 0 4px rgba(128, 90, 213, 0.6)",
      }}
    >
      Skip to main content
    </Box>
  );
}
