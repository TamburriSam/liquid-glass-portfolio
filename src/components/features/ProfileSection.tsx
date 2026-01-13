"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Heading,
  Text,
  VStack,
  Avatar,
  Progress,
  Flex,
  HStack,
  Button,
  Icon,
  Separator,
  Link, // ← added
} from "@chakra-ui/react";
import { LuDownload, LuGithub, LuLinkedin } from "react-icons/lu";
import { SiGooglescholar } from "react-icons/si";
import GlassCard from "@/components/ui/GlassCard";
import GradientText from "@/components/ui/GradientText";
import { RESUME_DATA } from "@/data/resume";
import { useTerminalStore } from "@/store/terminalStore";

// --- Sub-Component: Status Badge ---
const StatusTerminal = () => {
  const [text, setText] = useState("Welcome, Recruiter!");

  useEffect(() => {
    const timer = setTimeout(() => {
      setText("Available for Hire");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      bg="rgba(0, 0, 0, 0.8)"
      border="1px solid"
      borderColor="green.500/20"
      borderRadius="md"
      px={3}
      py={1.5}
      display="inline-flex"
      alignItems="center"
      boxShadow="0 0 10px rgba(72, 187, 120, 0.1)"
    >
      <Text
        fontFamily="mono"
        fontSize="xs"
        color="green.400"
        fontWeight="bold"
        letterSpacing="wider"
      >
        <Box as="span" color="green.600" mr={2}>
          ➜
        </Box>
        {text}
        <Box as="span" className="cursor-blink" ml={1}>
          _
        </Box>
      </Text>
    </Box>
  );
};

// --- Sub-Component: Skill Bar ---
const SkillBar = ({ name, level }: { name: string; level: number }) => (
  <Box w="full" mb={4}>
    <Flex justify="space-between" mb={2}>
      <Text fontSize="sm" fontWeight="semibold" color="whiteAlpha.900">
        {name}
      </Text>
    </Flex>
    <Progress.Root value={level} size="sm" colorPalette="purple">
      <Progress.Track bg="whiteAlpha.100" borderRadius="full" h="6px">
        <Progress.Range borderRadius="full" />
      </Progress.Track>
    </Progress.Root>
  </Box>
);

export default function ProfileSection() {
  const { profile, skills, socials } = RESUME_DATA;
  const addLog = useTerminalStore((state) => state.addLog);

  const handleDownload = () => {
    addLog("ui", "> [USER] Requested CV Download");
    setTimeout(
      () => addLog("net", "> [HTTP] GET /files/cv_2026.pdf 200 OK"),
      400
    );
    setTimeout(() => addLog("sys", "> [OS] Starting file transfer..."), 800);

    window.open("/files/cv_2026.pdf", "_blank");
  };

  return (
    <GlassCard>
      <VStack align="start" gap={6} width="full">
        {/* 1. HEADER */}
        <Avatar.Root
          size="2xl"
          border="4px solid"
          borderColor="purple.500"
          bg="whiteAlpha.100"
          w="24"
          h="24"
        >
          <Avatar.Fallback
            name={profile.name}
            fontSize="4xl"
            color="whiteAlpha.800"
          >
            {profile.initials}
          </Avatar.Fallback>
          <Avatar.Image src={profile.avatarUrl} />
        </Avatar.Root>

        <Box>
          <Heading
            size="4xl"
            fontWeight="black"
            letterSpacing="tighter"
            lineHeight="1"
            bgGradient="to-br"
            gradientFrom="white"
            gradientTo="purple.200"
            bgClip="text"
          >
            {profile.name}
          </Heading>
          <Text color="purple.300" fontSize="lg" mt={2} fontWeight="medium">
            {profile.title}
          </Text>
        </Box>

        <StatusTerminal />

        {/* 2. BIO */}
        <Text color="whiteAlpha.800" fontSize="md" lineHeight="1.7">
          {profile.description}{" "}
          <Text as="span" color="white" fontWeight="bold">
            {profile.highlight}
          </Text>
        </Text>

        {/* 3. ACTIONS */}
        <VStack align="start" gap={4} width="full">
          <Button
            size="sm"
            variant="outline"
            borderColor="purple.500/50"
            color="purple.200"
            px={6}
            _hover={{ bg: "purple.500/10", borderColor: "purple.400" }}
            onClick={handleDownload}
          >
            <Icon as={LuDownload} mr={2} /> Download CV
          </Button>

          {/* ✅ Socials now real links, footer-style */}
          <HStack gap={1}>
            {socials.map((social) => (
              <Link
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="sm"
                  variant="ghost"
                  color="whiteAlpha.600"
                  _hover={{ color: "white", bg: "whiteAlpha.100" }}
                  aria-label={social.platform}
                >
                  {social.icon === "github" && (
                    <Icon as={LuGithub} boxSize={5} />
                  )}
                  {social.icon === "linkedin" && (
                    <Icon as={LuLinkedin} boxSize={5} />
                  )}
                  {social.icon === "google-scholar" && (
                    <Icon as={SiGooglescholar} boxSize={5} />
                  )}
                </Button>
              </Link>
            ))}
          </HStack>
        </VStack>

        <Separator borderColor="whiteAlpha.200" width="full" />

        {/* 4. SKILLS */}
        <Box width="full">
          <Box mb={4}>
            <GradientText size="xl">Skills</GradientText>
          </Box>
          {skills.map((skill) => (
            <SkillBar key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </Box>
      </VStack>
    </GlassCard>
  );
}
