"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Box from "@mui/material/Box";

const SectionModel = dynamic(
  () => import("./SectionModel").then((m) => m.SectionModel),
  { ssr: false },
);

export function LazyModel({ path, scale, size = 90, sx = {} }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShow(true);
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={{ position: "absolute", width: size, height: size, ...sx }}
    >
      {show ? (
        <SectionModel
          path={path}
          scale={scale}
          size={size}
          sx={{ inset: 0, width: "100%", height: "100%" }}
        />
      ) : null}
    </Box>
  );
}
