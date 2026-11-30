"use client";

import Image from "next/image";
import { Box, Container, Typography } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import HardwareOutlinedIcon from "@mui/icons-material/HardwareOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import Reveal from "@/Common/Reveal";
import CtaBand from "@/Common/CtaBand";
import { KRONOX, LIGHT_BANNER } from "@/theme/brand";

const HERO_PHOTO =
  "https://pblol2.blob.core.windows.net/kronox/products/High%20Performance%203-Piece%20Ball%20Valves/series-77.png";

const SERIF = "Georgia, 'Times New Roman', serif";
const WIDE = 1200;

// How to tell a genuine Kronox valve: what is on the product and what comes with it.
const SIGNS = [
  {
    Icon: BrushOutlinedIcon,
    title: "KRONOX on the handle",
    text: "Every lever handle carries the Kronox wordmark, printed where you can see it.",
  },
  {
    Icon: HardwareOutlinedIcon,
    title: "KX cast into the body",
    text: "The KX mark is cast into the valve body itself, so it can't be peeled or painted on.",
  },
  {
    Icon: DescriptionOutlinedIcon,
    title: "Full documentation",
    text: "Genuine valves ship with their certificates and traceability, ready for your records.",
  },
  {
    Icon: LocalShippingOutlinedIcon,
    title: "Kronox UK stock",
    text: "Supplied by Kronox Valves (Valvenok Ltd) from UK stock, with dispatch confirmed on order.",
  },
];

// The registered-mark superscript used throughout the notice.
const R = () => (
  <Box component="sup" sx={{ fontSize: "0.6em" }}>
    ®
  </Box>
);

const noticeText = {
  fontFamily: SERIF,
  fontSize: { xs: "1rem", md: "1.08rem" },
  lineHeight: 1.9,
  color: KRONOX.text,
  mb: 2.5,
  textTransform: "none",
} as const;

export default function KronoxBrandPage() {
  return (
    <Box sx={{ bgcolor: "#fff" }}>
      {/* HERO: headline left, genuine product photo with a seal on the right */}
      <Box sx={{ ...LIGHT_BANNER, py: { xs: 7, md: 9 } }}>
        <Container maxWidth={false} sx={{ maxWidth: WIDE, position: "relative" }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.85fr" },
              gap: { xs: 5, md: 6 },
              alignItems: "center",
            }}
          >
            <Reveal>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  px: 1.5,
                  py: 0.6,
                  mb: 2.5,
                  borderRadius: "999px",
                  bgcolor: "#fff",
                  border: `1px solid ${KRONOX.line}`,
                }}
              >
                <VerifiedIcon sx={{ fontSize: 16, color: "primary.main" }} />
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "primary.main" }}>
                  The Kronox Brand
                </Typography>
              </Box>
              <Typography
                component="h1"
                sx={{
                  color: KRONOX.text,
                  fontWeight: 800,
                  fontSize: { xs: "2.3rem", md: "3.4rem" },
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                  maxWidth: 640,
                }}
              >
                Kronox valves: genuine, documented, UK-stocked
              </Typography>
              <Typography sx={{ color: KRONOX.steel, fontSize: { xs: "0.98rem", md: "1.08rem" }, mt: 2.5, maxWidth: 560, lineHeight: 1.65 }}>
                Kronox Valves is the industrial ball valve brand of Valvenok Ltd.
                We manufacture genuine Kronox product, supplied from UK stock with
                full documentation — not an imitation.
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3.5 }}>
                {["Two-piece", "Three-piece", "Flanged", "Multi-port", "Sanitary", "Fire-safe", "High-pressure"].map((r) => (
                  <Box
                    key={r}
                    sx={{
                      px: 1.5,
                      py: 0.5,
                      borderRadius: "999px",
                      bgcolor: "rgba(255,255,255,0.75)",
                      border: `1px solid ${KRONOX.line}`,
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: KRONOX.steelDeep,
                    }}
                  >
                    {r}
                  </Box>
                ))}
              </Box>
            </Reveal>

            <Reveal>
              <Box sx={{ position: "relative", mx: "auto", width: "100%", maxWidth: { xs: 340, md: 420 }, aspectRatio: "1 / 1" }}>
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    bgcolor: "#fff",
                    boxShadow: "0 24px 60px rgba(58,61,66,0.18)",
                    border: `6px solid #fff`,
                    outline: `2px solid ${KRONOX.redTint}`,
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={HERO_PHOTO}
                    alt="Genuine Kronox KX-77 three-piece ball valve with the KRONOX wordmark on the handle"
                    fill
                    sizes="(max-width: 900px) 340px, 420px"
                    style={{ objectFit: "contain", padding: "10%" }}
                    priority
                  />
                </Box>
                {/* seal */}
                <Box
                  sx={{
                    position: "absolute",
                    right: { xs: -4, md: -12 },
                    bottom: { xs: 8, md: 18 },
                    width: { xs: 96, md: 112 },
                    height: { xs: 96, md: 112 },
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "#fff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    boxShadow: "0 12px 28px rgba(224,57,62,0.35)",
                    border: "4px solid #fff",
                  }}
                >
                  <VerifiedIcon sx={{ fontSize: { xs: 24, md: 28 }, mb: 0.25 }} />
                  <Typography sx={{ fontSize: { xs: "0.62rem", md: "0.7rem" }, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", lineHeight: 1.2 }}>
                    Genuine
                    <br />
                    Kronox
                  </Typography>
                </Box>
              </Box>
            </Reveal>
          </Box>
        </Container>
      </Box>

      {/* HOW TO SPOT A GENUINE VALVE */}
      <Container maxWidth={false} sx={{ maxWidth: WIDE, py: { xs: 7, md: 10 } }}>
        <Reveal>
          <Box sx={{ textAlign: "center", maxWidth: 680, mx: "auto", mb: { xs: 4, md: 6 } }}>
            <Typography sx={{ color: "primary.main", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", mb: 1.5 }}>
              Know what you&apos;re buying
            </Typography>
            <Typography component="h2" sx={{ color: KRONOX.text, fontWeight: 800, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.15 }}>
              How to spot a genuine Kronox valve
            </Typography>
            <Typography sx={{ color: KRONOX.steel, mt: 1.5, lineHeight: 1.7 }}>
              Kronox two-piece, three-piece, flanged, multi-port, sanitary, fire-safe and
              high-pressure ranges are held in UK stock and backed by full certification
              and traceability. Every valve we ship is an authentic Kronox product.
            </Typography>
          </Box>
        </Reveal>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2.5 }}>
          {SIGNS.map(({ Icon, title, text }, i) => (
            <Reveal key={title}>
              <Box
                sx={{
                  height: "100%",
                  p: 3,
                  borderRadius: "14px",
                  border: `1px solid ${KRONOX.line}`,
                  bgcolor: "#fff",
                  position: "relative",
                  transition: "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": { borderColor: "primary.main", transform: "translateY(-4px)", boxShadow: "0 16px 32px rgba(58,61,66,0.10)" },
                }}
              >
                <Typography sx={{ position: "absolute", top: 18, right: 20, fontWeight: 800, fontSize: "1.6rem", color: KRONOX.redTint }}>
                  {String(i + 1).padStart(2, "0")}
                </Typography>
                <Box sx={{ width: 48, height: 48, borderRadius: "12px", bgcolor: KRONOX.redTint, color: "primary.main", display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Icon />
                </Box>
                <Typography sx={{ fontWeight: 800, color: KRONOX.text, mb: 1 }}>{title}</Typography>
                <Typography sx={{ color: KRONOX.steel, fontSize: "0.92rem", lineHeight: 1.65 }}>{text}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Container>

      {/* BRAND NOTICE */}
      <Box sx={{ bgcolor: KRONOX.mist, py: { xs: 7, md: 10 } }}>
        <Container maxWidth={false} sx={{ maxWidth: WIDE }}>
          <Box sx={{ maxWidth: 900, mx: "auto" }}>
            <Reveal>
              <Box
                component="article"
                sx={{
                  bgcolor: "#fff",
                  borderRadius: "14px",
                  overflow: "hidden",
                  display: "flex",
                  boxShadow: "0 10px 30px rgba(58,61,66,0.08)",
                }}
              >
                <Box sx={{ width: 8, flexShrink: 0, bgcolor: "primary.main" }} />
                <Box sx={{ px: { xs: 3, md: 6 }, py: { xs: 4, md: 6 } }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 1 }}>
                    <GavelOutlinedIcon sx={{ color: "primary.main" }} />
                    <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "primary.main" }}>
                      Brand notice
                    </Typography>
                  </Box>
                  <Typography component="h2" sx={{ fontFamily: SERIF, fontWeight: 700, color: KRONOX.text, fontSize: { xs: "1.5rem", md: "1.9rem" }, mb: 3.5 }}>
                    To whom it may concern
                  </Typography>

                  <Typography sx={noticeText}>
                    Some companies may claim that their ball valves are identical to Kronox<R />. They are not.
                    Any claim that ball valves made by a third party are identical to Kronox<R /> ball valves is
                    false, and constitutes a misrepresentation of origin, design and performance.
                  </Typography>
                  <Typography sx={noticeText}>
                    Kronox<R /> ball valves are built to a proprietary specification under strict quality
                    control. These elements define the true value of the brand — and cannot be replicated.
                    Kronox<R /> reserves all rights to protect its brand, its intellectual property, and its
                    market reputation.
                  </Typography>
                  <Typography sx={noticeText}>
                    Only products bearing the official Kronox<R /> logo are genuine. Products that do not carry
                    the logo are not authorised, not authentic, and do not represent Kronox<R /> quality,
                    origin, or performance. Any misleading representation of equivalence constitutes a
                    violation of brand rights.
                  </Typography>

                  <Box sx={{ mt: 4, pt: 3, borderTop: `1px solid ${KRONOX.line}`, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                      <VerifiedIcon sx={{ color: "primary.main", fontSize: 22 }} />
                      <Typography sx={{ fontFamily: SERIF, fontStyle: "italic", fontSize: "1.05rem", color: KRONOX.text, textTransform: "none" }}>
                        Imitation can copy the valve. It can never copy the soul behind it.
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "right" }}>
                      <Typography sx={{ fontWeight: 800, color: KRONOX.text, fontSize: "0.95rem" }}>Kronox Valves</Typography>
                      <Typography sx={{ color: KRONOX.steel, fontSize: "0.82rem" }}>Valvenok Ltd</Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Reveal>

          </Box>
        </Container>
      </Box>

      {/* REPORT COUNTERFEIT CTA */}
      <CtaBand
        title="Seen a counterfeit Kronox valve?"
        text="We actively investigate and act against unauthorised use of the Kronox name and mark. Send us the details and photos."
        primary={{ label: "Report a Counterfeit", href: "mailto:sales@kronoxvalve.com", external: true }}
        secondary={{ label: "Contact Us", href: "/contact#enquiry" }}
      />
    </Box>
  );
}
