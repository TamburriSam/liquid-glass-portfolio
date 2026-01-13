"use client";

import React from "react";
import { Flex, HStack, Text, Link, Icon } from "@chakra-ui/react";
import { LuGithub, LuLinkedin, LuCopyright } from "react-icons/lu";
import { RESUME_DATA } from "@/data/resume";
import { SiGooglescholar } from "react-icons/si";

export default function Footer() {
  const { socials, profile } = RESUME_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <Flex as="footer" justify="space-between" px={2} py={4}>
      <HStack color="whiteAlpha.500" fontSize="sm" gap={1}>
        <Icon as={LuCopyright} boxSize={3} />
        <Text>
          {currentYear} {profile.name}.
        </Text>
      </HStack>

      <HStack gap={6}>
        {socials.map((social) => (
          <Link
            key={social.platform}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            color="whiteAlpha.700"
            _hover={{ color: "purple.300" }}
            display="flex"
            alignItems="center"
            fontSize="sm"
            gap={2}
            fontWeight="medium"
          >
            {" "}
            {social.icon === "google-scholar" && (
              <Icon as={SiGooglescholar} boxSize={4} />
            )}
            {social.icon === "github" && <Icon as={LuGithub} boxSize={4} />}
            {social.icon === "linkedin" && <Icon as={LuLinkedin} boxSize={4} />}
            {social.platform}
          </Link>
        ))}
      </HStack>
    </Flex>
  );
}
