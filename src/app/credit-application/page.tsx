import { Box, Container, Typography } from "@mui/material";
import VerifiedIcon from "@mui/icons-material/Verified";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CreditApplicationForm from "./CreditApplicationForm";
import Reveal from "@/Common/Reveal";
import { KRONOX, LIGHT_BANNER } from "@/theme/brand";

const WIDE = 1200;

const STEPS = [
  { Icon: EditNoteOutlinedIcon, title: "Apply", text: "Tell us about your business and the credit terms you need." },
  { Icon: FactCheckOutlinedIcon, title: "We review", text: "Our team checks your details and may ask a few questions." },
  { Icon: HandshakeOutlinedIcon, title: "Account opened", text: "Once approved, you can order on your agreed trade terms." },
];

const NEEDS = [
  "Company registration number",
  "VAT number (if registered)",
  "Contact details for your accounts team",
  "The credit limit and payment terms you'd like",
];

const card = {
  bgcolor: "#fff",
  borderRadius: "14px",
  border: `1px solid ${KRONOX.line}`,
  boxShadow: "0 10px 28px rgba(58,61,66,0.06)",
  p: 3,
} as const;

const eyebrow = {
  color: "primary.main",
  fontSize: "0.72rem",
  fontWeight: 700,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
} as const;

export default function CreditApplicationPage() {
  return (
    <Box component="main" sx={{ bgcolor: KRONOX.mist }}>
      {/* BANNER */}
      <Box sx={{ ...LIGHT_BANNER, py: { xs: 6, md: 8 } }}>
        <Container maxWidth={false} sx={{ maxWidth: WIDE, position: "relative" }}>
          <Reveal>
            <Typography sx={{ ...eyebrow, mb: 2 }}>Trade accounts</Typography>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: "2.2rem", md: "3.2rem" },
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                color: KRONOX.text,
                maxWidth: 640,
              }}
            >
              Apply for a credit line
            </Typography>
            <Typography sx={{ color: KRONOX.steel, fontSize: { xs: "1rem", md: "1.08rem" }, lineHeight: 1.7, mt: 2, maxWidth: 560 }}>
              Set up trade credit terms with Kronox Valves. Tell us about your
              business and credit requirements, and our team will review your
              application and get back to you.
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 3 }}>
              {["Trade accounts", "Quick review", "UK based team"].map((c) => (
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
        </Container>
      </Box>

      {/* FORM + SIDE PANEL */}
      <Container maxWidth={false} sx={{ maxWidth: WIDE, py: { xs: 5, md: 8 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 340px" },
            gap: { xs: 4, md: 5 },
            alignItems: "start",
          }}
        >
          <Box sx={{ order: { xs: 2, md: 1 }, minWidth: 0 }}>
            <Reveal>
              <CreditApplicationForm />
            </Reveal>
          </Box>

          <Box component="aside" sx={{ order: { xs: 1, md: 2 }, display: "grid", gap: 2.5, position: { md: "sticky" }, top: { md: 120 } }}>
            <Reveal>
              <Box sx={card}>
                <Typography sx={{ ...eyebrow, mb: 2 }}>How it works</Typography>
                <Box sx={{ display: "grid", gap: 2.25 }}>
                  {STEPS.map(({ Icon, title, text }, i) => (
                    <Box key={title} sx={{ display: "flex", gap: 1.75 }}>
                      <Box sx={{ position: "relative", width: 40, height: 40, flexShrink: 0, borderRadius: "10px", bgcolor: KRONOX.redTint, color: "primary.main", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon sx={{ fontSize: 21 }} />
                        {i < STEPS.length - 1 && (
                          <Box sx={{ position: "absolute", top: 44, left: "50%", width: 2, height: 14, bgcolor: KRONOX.redTint, transform: "translateX(-50%)" }} />
                        )}
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 800, color: KRONOX.text, fontSize: "0.95rem" }}>
                          {i + 1}. {title}
                        </Typography>
                        <Typography sx={{ color: KRONOX.steel, fontSize: "0.86rem", lineHeight: 1.55 }}>{text}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Reveal>

            <Reveal>
              <Box sx={card}>
                <Typography sx={{ ...eyebrow, mb: 1.5 }}>What you&apos;ll need</Typography>
                <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: 1.1 }}>
                  {NEEDS.map((n) => (
                    <Box component="li" key={n} sx={{ display: "flex", gap: 1, alignItems: "flex-start", color: KRONOX.text, fontSize: "0.9rem" }}>
                      <CheckCircleOutlineIcon sx={{ fontSize: 18, color: "primary.main", mt: "2px" }} />
                      {n}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Reveal>

            <Reveal>
              <Box sx={{ ...card, bgcolor: "#FBEBEC", borderColor: "#F3D3D5" }}>
                <Typography sx={{ fontWeight: 800, color: KRONOX.text, mb: 0.5 }}>Questions?</Typography>
                <Typography sx={{ color: KRONOX.steel, fontSize: "0.88rem", mb: 1.5 }}>
                  Our team is happy to help before you apply.
                </Typography>
                <Box component="a" href="mailto:sales@kronoxvalve.com" sx={{ display: "flex", alignItems: "center", gap: 1, color: "primary.main", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", mb: 1, "&:hover": { textDecoration: "underline" } }}>
                  <MailOutlineIcon sx={{ fontSize: 18 }} /> <span className="email">sales@kronoxvalve.com</span>
                </Box>
                <Box component="a" href="tel:+447368137917" sx={{ display: "flex", alignItems: "center", gap: 1, color: "primary.main", fontWeight: 700, fontSize: "0.9rem", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
                  <PhoneOutlinedIcon sx={{ fontSize: 18 }} /> +44 7368 137917
                </Box>
              </Box>
            </Reveal>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
