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
      <Box
        sx={{
          display: { xs: "none", lg: "block" },
          position: "absolute",
          right: { lg: 64, xl: 96 },
          top: "14%",
          zIndex: 5,
          width: { lg: 340, xl: 400 },
          aspectRatio: "4/5",
          overflow: "hidden",
          pointerEvents: "none",
          maskImage:
            "radial-gradient(ellipse at 50% 42%, #000 52%, transparent 76%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 42%, #000 52%, transparent 76%)",
        }}
      >
        <Box
          component="img"
          src="/me.webp"
          alt="Saim Kaskar"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 18%",
            filter: "grayscale(15%)",
          }}
        />
      </Box>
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
