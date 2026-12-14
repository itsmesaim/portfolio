"use client";
import Box from "@mui/material/Box";
import { HeroText } from "./HeroText";
import { ScrollHint } from "./ScrollHint";

export function HeroSection({ showCv = false }) {
  return (
    <Box
      id="hero"
      component="section"
      sx={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        height: "auto",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 75% 50%, rgba(62,255,194,0.06) 0%, transparent 65%)",
        }}
      />
      <HeroText showCv={showCv} />
      <ScrollHint />

      {/* Bottom fade */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 240,
          background:
            "linear-gradient(to bottom, transparent 0%, #141414 100%)",
          pointerEvents: "none",
          zIndex: 15,
        }}
      />
    </Box>
  );
}
