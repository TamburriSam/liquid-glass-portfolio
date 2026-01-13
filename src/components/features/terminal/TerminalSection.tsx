"use client";

import React, { useEffect, useRef } from "react";
import { Box, Text, HStack, Card, Button } from "@chakra-ui/react";
import { LuTerminal } from "react-icons/lu";
import { useTerminalStore } from "@/store/terminalStore";
import { initVanillaModal, openVanillaModal } from "./contact-modal";

export default function TerminalSection() {
  const logs = useTerminalStore((state) => state.logs);
  const runTrace = useTerminalStore((state) => state.runTrace);
  const bottomRef = useRef<HTMLDivElement>(null);

  const hasInitialized = useRef(false);

  useEffect(() => {
    if (!hasInitialized.current) {
      runTrace("init");
      // Load the HTML/CSS
      initVanillaModal();
      hasInitialized.current = true;
    }
  }, [runTrace]);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const handleContactCommand = () => {
    runTrace("contact");
    openVanillaModal();
  };

  const cardBorder = "whiteAlpha.100";
  const backdropBlur = "blur(24px)";

  return (
    <Card.Root
      h="full"
      bg="rgba(5, 5, 8, 0.85)"
      borderColor={cardBorder}
      backdropFilter={backdropBlur}
      variant="outline"
      borderRadius="3xl"
      overflow="hidden"
    >
      <Card.Header
        pb={2}
        borderBottom="1px solid"
        borderColor="whiteAlpha.100"
        pt={6}
        px={6}
        flexShrink={0}
      >
        <HStack justify="space-between">
          <HStack gap={2}>
            <Box boxSize={3} bg="red.400" borderRadius="full" opacity={0.8} />
            <Box
              boxSize={3}
              bg="yellow.400"
              borderRadius="full"
              opacity={0.8}
            />
            <Box boxSize={3} bg="green.400" borderRadius="full" opacity={0.8} />
          </HStack>
          <Text
            fontFamily="mono"
            fontSize="xs"
            color="whiteAlpha.400"
            letterSpacing="widest"
          >
            BASH
          </Text>
        </HStack>
      </Card.Header>

      <Card.Body
        fontFamily="mono"
        fontSize="sm"
        display="flex"
        flexDirection="column"
        p={6}
        justifyContent="space-between"
        h="full"
        overflow="hidden"
      >
        <Box
          flex={1}
          overflowY="auto"
          minH="0"
          w="full"
          css={{
            "&::-webkit-scrollbar": { width: "0px" },
            scrollbarWidth: "none",
          }}
        >
          {logs.map((log) => (
            <Text
              key={log.id}
              color={log.category === "ui" ? "purple.300" : "green.400"}
              mb={2}
              fontSize="sm"
              textShadow="0 0 10px rgba(72, 187, 120, 0.3)"
            >
              {log.message}
            </Text>
          ))}

          <HStack mt={4}>
            <Text color="purple.400" fontWeight="bold">
              ➜
            </Text>
            <span ref={bottomRef} />
            <Text color="blue.400" fontWeight="bold">
              ~
            </Text>
            <Text className="cursor-blink" color="white">
              _
            </Text>
          </HStack>
        </Box>

        <Button
          size="sm"
          variant="outline"
          borderColor="whiteAlpha.200"
          color="whiteAlpha.600"
          _hover={{ bg: "whiteAlpha.100", color: "purple.300" }}
          onClick={handleContactCommand}
          fontFamily="mono"
          mt={4}
          flexShrink={0}
        >
          <LuTerminal style={{ marginRight: "8px" }} /> sh ./contact
        </Button>
      </Card.Body>
    </Card.Root>
  );
}
