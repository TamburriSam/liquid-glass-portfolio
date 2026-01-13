"use client";

import React from "react";
import { Box } from "@chakra-ui/react";
import Image from "next/image";

export default function Background() {
  return (
    <Box position="fixed" top="0" left="0" w="100vw" h="100vh" zIndex="-1">
      <Box position="absolute" inset="0">
        <Image
          src="/red.jpg"
          alt="Background"
          fill
          priority
          style={{
            objectFit: "cover",
            filter: "blur(10px)",
            transform: "scale(1.1)",
          }}
        />
      </Box>
      {/* Overlay */}
      <Box position="absolute" inset="0" bg="blackAlpha.800" />
    </Box>
  );
}
