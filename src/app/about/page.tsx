"use client";

import Image from "next/image";
import Link from "next/link";
import { Box, Container, Typography } from "@mui/material";
import EngineeringOutlinedIcon from "@mui/icons-material/EngineeringOutlined";
import VerifiedIcon from "@mui/icons-material/Verified";
import SellOutlinedIcon from "@mui/icons-material/SellOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { KRONOX, LIGHT_BANNER } from "@/theme/brand";
import Reveal from "@/Common/Reveal";
import CtaBand from "@/Common/CtaBand";

const KX = "https://pblol2.blob.core.windows.net/kronox/products/";
const WIDE = 1200;
const SERIF = "Georgia, 'Times New Roman', serif";

// Hero collage: three genuine (rebranded) Kronox photos.
const HERO_PHOTOS = [
  { src: KX + "One-piece-ball-valves/series-10-10.png", alt: "Kronox KX-10-10 one-piece ball valve" },
  { src: KX + "High%20Performance%203-Piece%20Ball%20Valves/series-77.png", alt: "Kronox KX-77 three-piece ball valve" },
  { src: KX + "Fire%20Safe%20Ball%20Valves/series-90.png", alt: "Kronox KX-90 fire-safe flanged ball valve" },
];

const VALUES = [
  {
    icon: VerifiedIcon,
    title: "Genuine Kronox Product",
    body: "Every Kronox valve we supply is genuine, with full documentation and a Kronox warranty.",
  },
  {
    icon: HandshakeOutlinedIcon,
    title: "UK Stock",
    body: "We hold Kronox valves in UK stock and supply certificates and datasheets for the series you order.",
  },
  {
    icon: EngineeringOutlinedIcon,
    title: "Technical Help",
    body: "We help you choose the right series, body and seat material, and end connection for your pressure, temperature and media.",
  },
  {
    icon: SellOutlinedIcon,
    title: "Prices Online",
    body: "Prices for standard items are published online, so you can compare before you enquire. We quote for project and non-standard orders.",
  },
];

// Who's who: the names people confuse.
const ENTITIES = [
  {
    icon: BusinessOutlinedIcon,
    role: "The company",
    name: "Valvenok Ltd",
    detail: "The UK company behind the Kronox Valves brand.",
  },
  {
    icon: WorkspacePremiumOutlinedIcon,
    role: "The brand",
    name: "Kronox Valves",
    detail: "The ball valve range we design and manufacture: specifications, prices, datasheets and quotes.",
  },
];

const RANGES = [
  { label: "One-piece", href: "/products/one-piece-ball-valves" },
  { label: "Two-piece", href: "/products/two-piece-ball-valves" },
  { label: "Three-piece", href: "/products/three-piece-ball-valves" },
  { label: "Flanged", href: "/products/flanged-ball-valves" },
  { label: "Multi-port", href: "/products/multi-port-ball-valves" },
  { label: "Sanitary", href: "/products/sanitary-ball-valves" },
  { label: "Fire-safe", href: "/products/fire-safe-ball-valves" },
  { label: "V-port", href: "/products/v-port-ball-valves" },
];

const R = ({ size = "0.6em" }: { size?: string }) => (
  <Box component="sup" sx={{ fontSize: size }}>
    ®
  </Box>
);

const eyebrow = {
  color: "primary.main",
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
} as const;

const storyText = {
  fontFamily: SERIF,
  fontSize: { xs: "1rem", md: "1.08rem" },
  lineHeight: 1.9,
  color: KRONOX.text,
  textTransform: "none",
} as const;

function PhotoCard({ src, alt, sx }: { src: string; alt: string; sx: object }) {
  return (
    <Box
      sx={{
        position: "absolute",
        borderRadius: "18px",
        bgcolor: "#fff",
        border: "5px solid #fff",
        boxShadow: "0 22px 50px rgba(58,61,66,0.18)",
        overflow: "hidden",
        transition: "transform 0.3s ease",
        "&:hover": { transform: "translateY(-6px) rotate(0deg)" },
        ...sx,
      }}
    >
      <Image src={src} alt={alt} fill sizes="(max-width: 900px) 45vw, 240px" style={{ objectFit: "contain", padding: "8%" }} />
    </Box>
  );
}

export default function AboutUsPage() {
  return (
    <Box sx={{ bgcolor: "#fff" }}>
      {/* HERO: headline left, photo collage right */}
      <Box sx={{ ...LIGHT_BANNER, py: { xs: 7, md: 9 } }}>
        <Container maxWidth={false} sx={{ maxWidth: WIDE, position: "relative" }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.1fr 0.9fr" }, gap: { xs: 5, md: 6 }, alignItems: "center" }}>
            <Reveal>
              <Typography sx={{ ...eyebrow, mb: 2 }}>About Kronox Valves</Typography>
              <Typography
                component="h1"
                sx={{
                  color: KRONOX.text,
                  fontWeight: 800,
                  fontSize: { xs: "2.3rem", md: "3.5rem" },
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                  maxWidth: 640,
                }}
              >
                Genuine Kronox<R size="0.45em" /> ball valves,
                <br />
                UK stock &amp; delivery
              </Typography>
              <Typography sx={{ color: KRONOX.steel, fontSize: { xs: "0.98rem", md: "1.08rem" }, mt: 2.5, maxWidth: 540, lineHeight: 1.65 }}>
                Kronox Valves designs and manufactures industrial ball valves — the Kronox brand of
                Valvenok Ltd — supplied from UK stock across the United Kingdom.
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3.5 }}>
                {["UK stock", "Full documentation", "Prices online"].map((c) => (
                  <Box
                    key={c}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      px: 1.5,
                      py: 0.6,
                      borderRadius: "999px",
                      bgcolor: "#fff",
                      border: `1px solid ${KRONOX.line}`,
                      fontSize: "0.82rem",
                      fontWeight: 700,
                      color: KRONOX.steelDeep,
                    }}
                  >
                    <VerifiedIcon sx={{ fontSize: 15, color: "primary.main" }} />
                    {c}
                  </Box>
                ))}
              </Box>
            </Reveal>

            <Reveal>
              <Box sx={{ position: "relative", mx: "auto", width: "100%", maxWidth: { xs: 360, md: 460 }, aspectRatio: "1.05 / 1" }}>
                <PhotoCard {...HERO_PHOTOS[0]} sx={{ left: 0, top: "6%", width: "48%", aspectRatio: "1 / 1", transform: "rotate(-5deg)" }} />
                <PhotoCard {...HERO_PHOTOS[2]} sx={{ right: 0, top: 0, width: "46%", aspectRatio: "1 / 1", transform: "rotate(4deg)" }} />
                <PhotoCard {...HERO_PHOTOS[1]} sx={{ left: "24%", bottom: 0, width: "54%", aspectRatio: "1 / 1", zIndex: 2 }} />
              </Box>
            </Reveal>
          </Box>
        </Container>
      </Box>

      {/* OUR STORY + WHO'S WHO */}
      <Container maxWidth={false} sx={{ maxWidth: WIDE, py: { xs: 7, md: 10 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.25fr 1fr" }, gap: { xs: 5, md: 8 }, alignItems: "center" }}>
          <Reveal>
            <Typography sx={{ ...eyebrow, mb: 1.5 }}>Our story</Typography>
            <Typography component="h2" sx={{ color: KRONOX.text, fontWeight: 800, fontSize: { xs: "1.7rem", md: "2.2rem" }, lineHeight: 1.15, mb: 3 }}>
              The industrial ball valve brand of Valvenok Ltd
            </Typography>
            <Typography sx={{ ...storyText, mb: 2.5 }}>
              Kronox Valves is the industrial ball valve brand of Valvenok Ltd. We design and
              manufacture the Kronox range, and this website is where we publish it: specifications,
              prices for standard items, datasheets and quotes.
            </Typography>
            <Typography sx={storyText}>
              That standard starts with Kronox<R /> — our own industrial ball valve range, designed and
              manufactured to recognised international standards. We supply genuine Kronox valves from
              UK stock with full documentation and a manufacturer&apos;s warranty.
            </Typography>
          </Reveal>

          <Box sx={{ display: "grid", gap: 2.5 }}>
            {ENTITIES.map(({ icon: Icon, role, name, detail }) => (
              <Reveal key={role}>
                <Box
                  sx={{
                    display: "flex",
                    gap: 2.5,
                    alignItems: "flex-start",
                    p: 3,
                    borderRadius: "14px",
                    border: `1px solid ${KRONOX.line}`,
                    bgcolor: "#fff",
                    boxShadow: "0 10px 28px rgba(58,61,66,0.06)",
                    borderLeft: "5px solid",
                    borderLeftColor: "primary.main",
                  }}
                >
                  <Box sx={{ width: 48, height: 48, flexShrink: 0, borderRadius: "12px", bgcolor: KRONOX.redTint, color: "primary.main", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon />
                  </Box>
                  <Box>
                    <Typography sx={{ ...eyebrow, fontSize: "0.68rem", mb: 0.5 }}>{role}</Typography>
                    <Typography sx={{ fontWeight: 800, color: KRONOX.text, fontSize: "1.1rem" }}>{name}</Typography>
                    <Typography sx={{ color: KRONOX.steel, fontSize: "0.92rem", lineHeight: 1.6, mt: 0.5 }}>{detail}</Typography>
                  </Box>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Box>
      </Container>

      {/* VALUES */}
      <Box sx={{ bgcolor: KRONOX.mist, py: { xs: 7, md: 10 } }}>
        <Container maxWidth={false} sx={{ maxWidth: WIDE }}>
          <Reveal>
            <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 } }}>
              <Typography sx={{ ...eyebrow, mb: 1.5 }}>What drives us</Typography>
              <Typography component="h2" sx={{ color: KRONOX.text, fontWeight: 800, fontSize: { xs: "1.7rem", md: "2.2rem" } }}>
                Our values
              </Typography>
            </Box>
          </Reveal>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2.5 }}>
            {VALUES.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 80}>
                <Box
                  sx={{
                    height: "100%",
                    p: 3,
                    borderRadius: "14px",
                    bgcolor: "#fff",
                    border: `1px solid ${KRONOX.line}`,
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
                  <Typography sx={{ color: KRONOX.steel, fontSize: "0.92rem", lineHeight: 1.65 }}>{body}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Container>
      </Box>

      {/* THE HOME OF KRONOX + RANGES */}
      <Box sx={{ bgcolor: "#FBEBEC", py: { xs: 7, md: 10 }, borderTop: `1px solid ${KRONOX.line}`, borderBottom: `1px solid ${KRONOX.line}` }}>
        <Container maxWidth={false} sx={{ maxWidth: 860, textAlign: "center" }}>
          <Reveal>
            <Typography sx={{ ...eyebrow, mb: 1.5 }}>Our brand</Typography>
            <Typography component="h2" sx={{ color: KRONOX.text, fontWeight: 800, fontSize: { xs: "1.7rem", md: "2.2rem" }, mb: 2.5 }}>
              The home of Kronox<R size="0.55em" />
            </Typography>
            <Typography sx={{ ...storyText, maxWidth: 680, mx: "auto" }}>
              Kronox<R /> is our own industrial ball valve range, designed and manufactured to recognised
              international standards. When you buy Kronox<R /> from us you get genuine Kronox valves from
              UK stock with full documentation and a manufacturer&apos;s warranty. For help choosing a
              series,{" "}
              <Link href="/contact" style={{ color: KRONOX.red, fontWeight: 700 }}>
                get in touch with our team
              </Link>
              .
            </Typography>
            <Typography sx={{ color: KRONOX.steelDeep, fontWeight: 700, fontSize: "0.9rem", mt: 5, mb: 2 }}>
              Explore the Kronox ranges
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.25 }}>
              {RANGES.map((r) => (
                <Box
                  key={r.href}
                  component={Link}
                  href={r.href}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 2,
                    py: 1,
                    borderRadius: "999px",
                    bgcolor: "#fff",
                    border: `1px solid ${KRONOX.line}`,
                    color: KRONOX.text,
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    textDecoration: "none",
                    transition: "border-color 0.15s ease, color 0.15s ease, transform 0.15s ease",
                    "&:hover": { borderColor: "primary.main", color: "primary.main", transform: "translateY(-2px)" },
                    "&:hover svg": { transform: "translateX(2px)" },
                  }}
                >
                  {r.label}
                  <ArrowForwardIcon sx={{ fontSize: 16, transition: "transform 0.15s ease" }} />
                </Box>
              ))}
            </Box>
          </Reveal>
        </Container>
      </Box>

      <CtaBand
        title="Want to work with us?"
        text="Reach out to our technical sales team to discuss specifications, lead times or a quote for your project."
        primary={{ label: "Contact Sales", href: "/contact#enquiry" }}
        secondary={{ label: "Browse Products", href: "/products" }}
      />
    </Box>
  );
}
