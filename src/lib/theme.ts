/**
 * ELITEMPIRE Studio — Centralized Design System & Color Palette
 * 
 * Single source of truth for all colors, tones, and glows across the platform.
 * To change or tune the website theme, update the values in this file!
 */

export const THEME_COLORS = {
  // Brand Accents
  accent: "#C41E4A",         // Bright Burgundy-Crimson (Primary highlight, links, beacons)
  accentBase: "#1C0006",     // Velvet Midnight Burgundy (Button backgrounds, dark containers)
  accentLight: "#E8436B",    // Bright Crimson (Readable text highlights, active nodes)
  accentHover: "#33000C",    // Rich hover state for buttons & cards

  // Surface & Hierarchy
  bg: "#040102",             // Deepest midnight void background
  surface: "#0A0406",        // Standard container surface
  surfaceElevated: "#120709",// Elevated cards / popovers
  surfaceCard: "#0E0507",    // Feature card base
  surfaceGlass: "rgba(8, 2, 4, 0.85)", // Glassmorphism backdrop

  // Borders
  border: "#2A2023",         // Subtle structural borders
  borderSubtle: "rgba(196, 30, 74, 0.2)",
  borderAccent: "rgba(196, 30, 74, 0.55)",
  borderActive: "rgba(196, 30, 74, 0.75)",

  // Typography
  textPrimary: "#F7F3F4",   // Soft crisp white with subtle burgundy warmth
  textSecondary: "#C9BEC1", // Burgundy-tinted muted slate for body paragraphs
  textMuted: "#9E9195",     // Dim secondary labels / metadata
  textDim: "#6B5F63",       // Inactive numbers / decorative counters
} as const;

export const THEME_ASSETS = {
  logo: "/logo-red-transparent.png",
  favicon: "/favicon-red-transparent.png",
} as const;

export type ThemeColors = typeof THEME_COLORS;

/**
 * Converts any 6-digit hex color to an RGBA string with the given alpha transparency.
 * Example: hexToRgba("#800020", 0.5) -> "rgba(128, 0, 32, 0.5)"
 */
export function hexToRgba(hex: string, alpha: number): string {
  const cleanHex = hex.replace("#", "");
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Generates an RGBA string based on the current primary accent color.
 */
export function accentRgba(alpha: number): string {
  return hexToRgba(THEME_COLORS.accent, alpha);
}

/**
 * Generates an RGBA string based on the base dark accent color.
 */
export function accentBaseRgba(alpha: number): string {
  return hexToRgba(THEME_COLORS.accentBase, alpha);
}

/**
 * Glow color resolved via CSS vars so intensity can be tuned in one place.
 * --glow-rgb / --glow-strength are defined in globals.css per theme.
 */
function glowRgba(alpha: number): string {
  return `rgba(var(--glow-rgb), calc(${alpha} * var(--glow-strength)))`;
}

/**
 * Common pre-computed gradients for background glows and ambient lighting.
 */
export const THEME_GRADIENTS = {
  textAccent: `linear-gradient(135deg, ${THEME_COLORS.accentLight} 0%, ${THEME_COLORS.accent} 52%, ${THEME_COLORS.accentBase} 100%)`,
  heroCenterGlow: `radial-gradient(ellipse at 50% 30%, ${glowRgba(0.85)} 0%, ${accentRgba(0.12)} 45%, transparent 70%)`,
  heroHorizonGlow: `radial-gradient(ellipse at 50% 100%, ${glowRgba(0.95)} 0%, ${accentRgba(0.2)} 45%, transparent 75%)`,
  processAmbientGlow: `radial-gradient(circle, ${glowRgba(0.92)} 0%, ${accentRgba(0.14)} 45%, transparent 70%)`,
  ctaOrbGlow: `radial-gradient(ellipse, ${glowRgba(0.95)} 0%, ${accentRgba(0.14)} 40%, transparent 70%)`,
  footerAmbientGlow: `radial-gradient(ellipse at center, ${glowRgba(0.95)} 0%, ${accentRgba(0.18)} 40%, transparent 70%)`,
  cardHoverGlow: `radial-gradient(ellipse at 50% 0%, ${glowRgba(0.6)} 0%, ${accentRgba(0.12)} 40%, transparent 60%)`,
} as const;

export default THEME_COLORS;
