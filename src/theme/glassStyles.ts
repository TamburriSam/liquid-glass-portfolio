import { defineTextStyles } from "@chakra-ui/react";

// 1. Standardized Padding & Spacing
export const cardLayout = {
  padding: { base: 8 }, // 24px mobile, 32px desktop
  gap: 4,
  borderRadius: "3xl",
};

// 2. The Glass Visuals
export const glassCardStyles = {
  bg: "rgba(5, 5, 8, 0.6)", // Darker, cleaner base
  backdropFilter: "blur(20px)",
  border: "1px solid",
  borderColor: "whiteAlpha.100",
  borderRadius: cardLayout.borderRadius,
  boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
};

// 3. Variant for the Contact Card (Gradient)
export const glassGradientStyles = {
  ...glassCardStyles,
  bgGradient: "to-br",
  gradientFrom: "rgba(40, 30, 60, 0.9)",
  gradientTo: "rgba(20, 20, 25, 0.9)",
  borderColor: "purple.500/30",
};

// 4. Variant for Inner Cards (Projects/Timeline)
export const glassSubtleStyles = {
  bg: "whiteAlpha.50",
  border: "1px solid",
  borderColor: "whiteAlpha.100",
  borderRadius: "xl",
  transition: "all 0.2s",
  _hover: {
    borderColor: "purple.500/30",
    bg: "whiteAlpha.100",
  },
};
