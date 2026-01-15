"use client";

import React from "react";
import { Card, Box, CardRootProps } from "@chakra-ui/react";
import {
  glassCardStyles,
  glassGradientStyles,
  cardLayout,
} from "@/theme/glassStyles";
import GradientText from "@/components/ui/GradientText";

// Use Omit to remove the original 'variant' from CardRootProps
interface GlassCardProps extends Omit<CardRootProps, "variant"> {
  children: React.ReactNode;
  title?: string;
  action?: React.ReactNode;
  variant?: "base" | "gradient"; // Now this won't clash
  scrollable?: boolean;
}

export default function GlassCard({
  children,
  title,
  action,
  variant = "base",
  scrollable = true, // Default to true so boxes behave uniformly
  ...props
}: GlassCardProps) {
  const styles = variant === "gradient" ? glassGradientStyles : glassCardStyles;

  return (
    <Card.Root
      h="full" // Always fill the grid cell
      css={styles}
      overflow="hidden" // Ensures rounded corners clip content
      {...props}
    >
      {/* 1. AUTOMATIC HEADER: Only renders if title or action exists */}
      {(title || action) && (
        <Card.Header>
          {title && <GradientText size="3xl">{title}</GradientText>}
          {action && <Box>{action}</Box>}
        </Card.Header>
      )}

      {/* 2. AUTOMATIC BODY: Handles padding and scrolling */}
      <Card.Body>{children}</Card.Body>
    </Card.Root>
  );
}
