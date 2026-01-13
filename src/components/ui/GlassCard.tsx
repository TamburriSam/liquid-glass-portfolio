"use client";

import React from "react";
import { Card, Box, CardRootProps } from "@chakra-ui/react";
import {
  glassCardStyles,
  glassGradientStyles,
  cardLayout,
} from "@/theme/glassStyles";
import GradientText from "@/components/ui/GradientText";

interface GlassCardProps extends CardRootProps {
  children: React.ReactNode;
  title?: string; // Optional: If provided, renders a standard header
  action?: React.ReactNode; // Optional: Top right button/icon
  variant?: "base" | "gradient";
  scrollable?: boolean; // If true, enables the internal scrollbar logic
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
