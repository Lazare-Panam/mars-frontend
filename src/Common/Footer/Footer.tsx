"use client";
import { ADDRESS } from "@/lib/address";

import { Box, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

const FOOTER_COLUMNS: { heading: string; links: { label: string; href: string; newTab?: boolean }[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Kronox Brand", href: "/kronox-brand" },
      { label: "News", href: "/news" },
    ],
  },
  {
    heading: "Products",
    links: [
      {
        label: "Two-Piece Ball Valves",
        href: "/products/two-piece-ball-valves",
      },
      {
        label: "Three-Piece Ball Valves",
        href: "/products/three-piece-ball-valves",
      },
      { label: "Flanged Ball Valves", href: "/products/flanged-ball-valves" },
      {
        label: "Multi-Port Ball Valves",
        href: "/products/multi-port-ball-valves",
      },
      { label: "Sanitary Ball Valves", href: "/products/sanitary-ball-valves" },
      {
        label: "Fire Safe Ball Valves",
        href: "/products/fire-safe-ball-valves",
      },
      { label: "Actuated Packages", href: "/actuated-packages" },
      { label: "V-Port Ball Valves", href: "/products/v-port-ball-valves" },
      { label: "Product Index", href: "/product-index" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Returns Policy", href: "/return-policy" },
      { label: "Delivery Information", href: "/delivery-information" },
      { label: "Contact Us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <Box
      component="footer"
      id="footer"
      sx={{
        // Kronox red, deepening slightly to the bottom-right.
        background: "linear-gradient(135deg, #E0393E 0%, #C42E33 100%)",
        color: "rgba(255,255,255,0.9)",
      }}
    >
      <Box
        sx={{
          maxWidth: "1280px",
          mx: "auto",
          px: { xs: 3, md: 8 },
          py: { xs: 4, md: 8 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr 1fr 1fr" },
          gap: { xs: 3, md: 4 },
        }}
      >
        {/* brand + contact */}
        <Box>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: { xs: 1.5, md: 2.5 } }}
          >
            {/* Full-width wordmark: the logo is wide (about 3.6:1), so a
                square box shrank it to an unreadable size. */}
            <Box sx={{ position: "relative", width: { xs: 160, md: 210 }, height: { xs: 44, md: 58 }, bgcolor: "#F3F3F3", borderRadius: "2px" }}>
              <Image
                src="https://pblol2.blob.core.windows.net/kronox/favicons/kronox-logo-cropped.svg"
                alt="Kronox Valves UK logo"
                fill
                unoptimized
                style={{ objectFit: "contain", padding: "10px 14px" }}
              />
            </Box>
          </Box>

          <Typography
            sx={{ fontSize: { xs: "0.8rem", md: "0.85rem" }, lineHeight: { xs: 1.55, md: 1.7 }, mb: { xs: 2, md: 3 }, maxWidth: 320 }}
          >
            Manufacturer of genuine Kronox industrial ball valves — UK stock,
            full documentation and fast delivery.
          </Typography>

          <Box sx={{ display: "flex", flexDirection: { xs: "row", md: "column" }, flexWrap: "wrap", columnGap: 2.5, rowGap: { xs: 1, md: 1.2 } }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: "0.85rem",
              }}
            >
              <EmailOutlinedIcon
                sx={{ fontSize: 16, color: "#fff" }}
              />
              <Typography
                className="email"
                sx={{ fontSize: "0.85rem" }}
              >
                sales@kronoxvalve.com
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: "0.85rem",
              }}
            >
              <PhoneOutlinedIcon
                sx={{ fontSize: 16, color: "#fff" }}
              />
              <Typography sx={{ fontSize: "0.85rem" }}>
                +44 7368 137917
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
                fontSize: "0.85rem",
                flexBasis: { xs: "100%", md: "auto" },
              }}
            >
              <LocationOnOutlinedIcon
                sx={{ fontSize: 16, color: "#fff", mt: 0.2 }}
              />
              <Typography
                component="address"
                sx={{
                  fontSize: { xs: "0.78rem", md: "0.85rem" },
                  fontStyle: "normal",
                  lineHeight: 1.6,
                  "& br": { display: { xs: "none", md: "inline" } },
                }}
              >
                {ADDRESS.name}
                <br />
                <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>, </Box>
                {ADDRESS.street}
                <br />
                <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>, </Box>
                {ADDRESS.locality}, {ADDRESS.postcode}
                <br />
                <Box component="span" sx={{ display: { xs: "inline", md: "none" } }}>, </Box>
                {ADDRESS.country}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* link columns (phones: tap-to-open rows below) */}
        {FOOTER_COLUMNS.map((col) => (
          <Box key={col.heading} sx={{ display: { xs: "none", md: "block" } }}>
            <Typography
              sx={{
                color: "#fff",
                fontWeight: 700,
                fontSize: "0.85rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                mb: 2,
              }}
            >
              {col.heading}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
              {col.links.map((link) => (
                <Typography
                  key={link.label}
                  component={Link}
                  href={link.href}
                  target={link.newTab ? "_blank" : undefined}
                  rel={link.newTab ? "noopener noreferrer" : undefined}
                  sx={{
                    position: "relative",
                    display: "inline-block",
                    width: "fit-content",
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.88)",
                    textDecoration: "none",
                    transition: "color 0.2s ease, transform 0.2s ease",
                    "&:hover": {
                      color: "#fff",
                      textDecoration: "underline",
                      textDecorationColor: "#fff",
                      textUnderlineOffset: "4px",
                      transform: "translateX(3px)",
                    },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          </Box>
        ))}

        {/* phones: each column folds into a row; tap to show its links */}
        <Box sx={{ display: { xs: "block", md: "none" }, borderTop: "1px solid rgba(255,255,255,0.25)" }}>
          {FOOTER_COLUMNS.map((col) => (
            <Box
              component="details"
              key={col.heading}
              sx={{
                borderBottom: "1px solid rgba(255,255,255,0.25)",
                "& summary": { listStyle: "none" },
                "& summary::-webkit-details-marker": { display: "none" },
                "&[open] .chev": { transform: "rotate(180deg)" },
              }}
            >
              <Box
                component="summary"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  py: 1.6,
                  cursor: "pointer",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                }}
              >
                {col.heading}
                <ExpandMoreIcon className="chev" sx={{ fontSize: 20, transition: "transform 0.2s ease" }} />
              </Box>
              <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 2, rowGap: 1.2, pb: 2 }}>
                {col.links.map((link) => (
                  <Typography
                    key={link.label}
                    component={Link}
                    href={link.href}
                    target={link.newTab ? "_blank" : undefined}
                    rel={link.newTab ? "noopener noreferrer" : undefined}
                    sx={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.9)", textDecoration: "none" }}
                  >
                    {link.label}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* bottom bar */}
      <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.25)" }}>
        <Box
          sx={{
            maxWidth: "1280px",
            mx: "auto",
            px: { xs: 3, md: 8 },
            py: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1.25, md: 2 },
          }}
        >
          <Typography
            sx={{ fontSize: { xs: "0.72rem", md: "0.8rem" }, color: "rgba(255,255,255,0.85)" }}
          >
            © {new Date().getFullYear()} Kronox Valves All rights reserved.
          </Typography>

          {/* Google "Preferred sources" button. publisher.js (loaded in app/layout.tsx) injects the button
              into this div by its `google-add-preferred-source-btn` attribute. Plain <div>, NOT MUI <Box>:
              Box filters props through Emotion's is-prop-valid, which would strip this non-standard
              attribute. Attribute spread in (not in React's typed div props); suppressHydrationWarning
              because Google's async script may populate this node around hydration. */}
          <div
            suppressHydrationWarning
            {...({
              "google-add-preferred-source-btn": "",
              "data-theme": "dark",
            } as Record<string, string>)}
          />
        </Box>
      </Box>
    </Box>
  );
}
