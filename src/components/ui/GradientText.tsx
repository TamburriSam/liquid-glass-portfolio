"use client";

import React from "react";
import { Heading, HeadingProps } from "@chakra-ui/react";

interface GradientTextProps extends HeadingProps {
  children: React.ReactNode;
}

export default function GradientText({
  children,
  size = "xl",
  ...props
}: GradientTextProps) {
  return (
    <Heading
      size={size}
      fontWeight="extrabold"
      letterSpacing="tight"
      bgGradient="to-r"
      gradientFrom="purple.200"
      gradientTo="blue.200"
      bgClip="text"
      display="inline-block"
      {...props}
    >
      {children}
    </Heading>
  );
}
