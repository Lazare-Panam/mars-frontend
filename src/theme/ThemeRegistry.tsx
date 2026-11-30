"use client";

import * as React from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const theme = createTheme({
  palette: {
    // Kronox Valves palette, taken from the v6 logo. Light only: no black
    // or dark backgrounds anywhere on the site.
    primary: {
      main: "#E0393E", // Kronox red (logo accent)
      dark: "#B8262C",
      light: "#F09A9D",
      contrastText: "#fff",
    },
    secondary: {
      main: "#6E7175", // steel grey (logo letters)
      dark: "#575A5F",
      light: "#A3A6AB",
      contrastText: "#fff",
    },
    background: {
      default: "#EDEEF0",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#3A3D42", // charcoal grey, replaces pure black
      secondary: "#6E7175",
    },
    divider: "#DFE0E2",
  },
  typography: {
    fontFamily: "var(--font-body), sans-serif",
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: "smooth" },
        // SITE RULE: every word of visible text starts with a capital letter,
        // everywhere (headings, body, blog, chips, labels, menus, new sections).
        // Only what visitors type into form fields is left as typed.
        body: { textTransform: "capitalize" },
        // browsers reset buttons to no transform; keep them on the rule too
        "button, [role='button'], summary": { textTransform: "capitalize" },
        "input, textarea, select, [contenteditable]": { textTransform: "none" },
        // the one exception: email addresses stay exactly as written
        ".email, .email *": { textTransform: "none !important" },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          textTransform: "capitalize",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        label: {
          textTransform: "capitalize",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "capitalize",
        },
      },
    },
  },
});

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: false }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
