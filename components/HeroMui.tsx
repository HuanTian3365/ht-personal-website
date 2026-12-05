"use client";

import { Box, Stack, Avatar, Typography, Button } from "@mui/material";
import Link from "next/link";
import { profile } from "@/lib/content";
import { GITHUB_URL } from "@/lib/site";

const ghost = {
  color: "var(--text)",
  borderColor: "var(--line-2)",
  fontWeight: 600,
  px: 3.5,
  py: 1.2,
  borderRadius: "10px",
  "&:hover": { borderColor: "var(--accent)", color: "var(--accent)", backgroundColor: "transparent" },
};

export default function HeroMui() {
  return (
    <Box
      component="section"
      id="s-hero"
      sx={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "var(--bg)",
        color: "var(--text)",
        px: 3,
        py: 10,
      }}
    >
      <Stack sx={{ alignItems: "center", textAlign: "center", maxWidth: 720 }}>
        <Avatar
          src="/avatar.png"
          alt={`${profile.nameCn}的头像`}
          sx={{
            width: 116,
            height: 116,
            mb: 3,
            boxShadow: "0 16px 44px -16px rgba(0,0,0,0.6)",
            bgcolor: "var(--card)",
          }}
        />

        <Typography
          component="h1"
          sx={{
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 0.98,
            fontSize: "clamp(2.4rem, 6.2vw, 4.1rem)",
            color: "var(--text)",
          }}
        >
          {profile.nameCn}
        </Typography>

        <Typography
          sx={{
            mt: 2,
            fontSize: 13,
            letterSpacing: "0.32em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          {profile.nameEn}
        </Typography>

        <Typography sx={{ mt: 2.5, fontSize: 15, color: "var(--muted)" }}>
          独立开发者 / AI全栈开发
        </Typography>

        <Typography sx={{ mt: 2, fontSize: 15, fontStyle: "italic", color: "var(--faint)" }}>
          “{profile.quote}”
        </Typography>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ mt: 5, width: { xs: "100%", sm: "auto" } }}>
          <Button
            component={Link}
            href="/projects"
            variant="contained"
            disableElevation
            sx={{
              bgcolor: "var(--accent)",
              color: "var(--accent-ink)",
              fontWeight: 600,
              px: 3.5,
              py: 1.2,
              borderRadius: "10px",
              "&:hover": { filter: "brightness(1.06)" },
            }}
          >
            查看作品
          </Button>
          <Button
            component="a"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            sx={ghost}
          >
            GitHub
          </Button>
          <Button component={Link} href="/blog" variant="outlined" sx={ghost}>
            博客
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
