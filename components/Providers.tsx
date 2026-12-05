"use client";

import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#2FE6A6", contrastText: "#04120C" },
    background: { default: "#0A0B0D", paper: "#111316" },
    text: { primary: "#F3F2EE", secondary: "#9BA1A8" },
    divider: "rgba(255,255,255,0.09)",
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily:
      'var(--font-geist-sans), "PingFang SC", "Microsoft YaHei UI", system-ui, sans-serif',
    button: { textTransform: "none", fontWeight: 600, letterSpacing: 0 },
  },
});

export default function Providers({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
