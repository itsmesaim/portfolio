"use client";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { motion } from "motion/react";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { personal } from "@/data/personal";

const mono = {
  fontFamily: '"Geist Mono","Courier New",monospace',
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  fontSize: "0.72rem",
};

const CV_HREF = "/cv/saim-kaskar.pdf";

const up = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
});

const linkSx = {
  fontFamily: '"Satoshi",sans-serif',
  fontSize: { xs: "1rem", md: "1.1rem" },
  fontWeight: 500,
  color: "#707070",
  textDecoration: "none",
  transition: "color 0.2s ease",
  "&:hover": { color: "#3EFFC2" },
};

export function HeroText({ showCv = false }) {
  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,
        zIndex: 20,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        px: { xs: 3, sm: 5, md: 5, lg: 6 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: { xs: 80, md: 110 },
          left: { xs: 24, md: 40, lg: 48 },
          pointerEvents: "all",
        }}
      >
        <motion.div {...up(0.1)}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box sx={{ width: 24, height: 1, background: "#3EFFC2" }} />
            <Typography sx={{ ...mono, color: "#3EFFC2" }}>
              00 / Index
            </Typography>
          </Box>
        </motion.div>
      </Box>

      <Box
        sx={{
          position: "absolute",
          top: { md: 110 },
          right: { md: 40, lg: 48 },
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          gap: 1.5,
          textAlign: "right",
          pointerEvents: "all",
          maxWidth: 320,
        }}
      >
        <motion.div {...up(0.2)}>
          <Typography
            sx={{ ...mono, color: "#505050", letterSpacing: "0.06em" }}
          >
            Eligible to work in Ireland
          </Typography>
          <Typography
            sx={{ ...mono, color: "#505050", letterSpacing: "0.06em" }}
          >
            (Stamp 1G)
          </Typography>
        </motion.div>
        <motion.div {...up(0.28)}>
          <Typography sx={{ ...mono, color: "#505050" }}>
            MSc · Griffith Dublin
          </Typography>
        </motion.div>
      </Box>

      <Box sx={{ pointerEvents: "all" }}>
        <Typography
          component="h1"
          aria-label="Saim Kaskar"
          sx={{
            m: 0,
            p: 0,
            fontFamily: '"Clash Display",sans-serif',
            fontWeight: 600,
            fontSize: "clamp(4rem, 14vw, 14rem)",
            lineHeight: 0.86,
            letterSpacing: "-0.045em",
            color: "#F5F5F5",
          }}
        >
          Saim
          <Box component="span" sx={{ display: "block", color: "#3EFFC2" }}>
            Kaskar.
          </Box>
        </Typography>

        <motion.div {...up(0.15)}>
          <Typography
            sx={{
              fontFamily: '"Satoshi",sans-serif',
              fontSize: { xs: "1.05rem", md: "1.35rem" },
              letterSpacing: "-0.01em",
              maxWidth: 720,
              mt: { xs: 2, md: 3 },
              color: "#F5F5F5",
              fontWeight: 500,
              lineHeight: 1.35,
            }}
          >
            Full-stack developer (React, Node.js, Python) who builds AI
            features. Dublin. Stamp 1G. Open to graduate and junior roles.
          </Typography>
        </motion.div>

        <motion.div {...up(0.25)}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 3, md: 4 },
              mt: { xs: 4, md: 5 },
              flexWrap: "wrap",
            }}
          >
            <MagneticButton>
              <Box
                component="a"
                href="#projects"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  textDecoration: "none",
                  cursor: "pointer",
                  "&:hover .arrow": { transform: "translateX(5px)" },
                  "&:hover .label": { color: "#3EFFC2" },
                }}
              >
                <Typography
                  className="label"
                  sx={{
                    fontFamily: '"Satoshi",sans-serif',
                    fontSize: { xs: "1rem", md: "1.1rem" },
                    fontWeight: 500,
                    color: "#F5F5F5",
                    borderBottom: "1px solid #3EFFC2",
                    pb: 0.25,
                    transition: "color 0.2s ease",
                  }}
                >
                  See the work
                </Typography>
                <Box
                  className="arrow"
                  sx={{
                    color: "#3EFFC2",
                    fontFamily: '"Geist Mono",monospace',
                    fontSize: "1.1rem",
                    transition: "transform 0.25s ease",
                  }}
                >
                  →
                </Box>
              </Box>
            </MagneticButton>

            <MagneticButton>
              <Box component="a" href="#contact" sx={linkSx}>
                Get in touch
              </Box>
            </MagneticButton>

            <MagneticButton>
              <Box
                component="a"
                href={personal.social.github}
                target="_blank"
                rel="noopener noreferrer"
                sx={linkSx}
              >
                GitHub
              </Box>
            </MagneticButton>

            <MagneticButton>
              <Box
                component="a"
                href={personal.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                sx={linkSx}
              >
                LinkedIn
              </Box>
            </MagneticButton>

            {/* Renders only when public/cv/saim-kaskar.pdf is on disk. */}
            {showCv ? (
              <MagneticButton>
                <Box component="a" href={CV_HREF} sx={linkSx}>
                  CV
                </Box>
              </MagneticButton>
            ) : null}
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}
