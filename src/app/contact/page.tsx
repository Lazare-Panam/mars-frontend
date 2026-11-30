import type { Metadata } from "next";
import Link from "next/link";
import { Box, Container, Typography } from "@mui/material";
import ContactForm from "./ContactForm";
import Reveal from "@/Common/Reveal";
import { JsonLd } from "@/lib/jsonLd";
import { SITE_URL } from "@/lib/site";
import { ADDRESS } from "@/lib/address";
import { KRONOX, LIGHT_BANNER } from "@/theme/brand";
import ProductPageHero from "@/Common/product/ProductPageHero";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import SouthIcon from "@mui/icons-material/South";

const EMAIL = "sales@kronoxvalve.com";
const PHONE = "+44 7368 137917";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: {
    absolute: "Contact Kronox Valves — Kronox Ball Valve Quotes & Technical Help",
  },
  description:
    "Ask for a Kronox ball valve quote, datasheet or certificate. Send your size, pressure, end connection and media, and our UK team will reply.",
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Kronox Valves",
  url: `${SITE_URL}/contact`,
  mainEntity: {
    "@type": "Organization",
    name: "Kronox Valves",
    url: SITE_URL,
    email: EMAIL,
    telephone: PHONE,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: EMAIL,
      telephone: PHONE,
      areaServed: "GB",
      availableLanguage: "English",
    },
  },
};

const WHATSAPP = `https://wa.me/447368137917?text=${encodeURIComponent("Hi Kronox Valves, I have a question about Kronox valves.")}`;

// Short chips; the full hint sits underneath.
const WHAT_TO_INCLUDE = [
  "Valve type & size",
  "Pressure & temperature",
  "End connection",
  "Body & seat material",
  "Media & quantity",
  "Certificates needed",
];

const QUICK_ACTIONS = [
  { icon: PhoneOutlinedIcon, label: "Call", href: `tel:${PHONE.replace(/\s/g, "")}` },
  { icon: MailOutlinedIcon, label: "Email", href: `mailto:${EMAIL}` },
  { icon: WhatsAppIcon, label: "WhatsApp", href: WHATSAPP, external: true },
];

const CONTACT_ROWS = [
  { icon: MailOutlinedIcon, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: PhoneOutlinedIcon, label: "Phone", value: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
  { icon: LocationOnOutlinedIcon, label: "Office", value: `${ADDRESS.street}, ${ADDRESS.locality} ${ADDRESS.postcode}` },
  { icon: PublicOutlinedIcon, label: "We supply", value: "Customers across the United Kingdom" },
];

const RESOURCES: { icon: typeof GridViewOutlinedIcon; title: string; text: string; cta: string; href: string; external?: boolean }[] = [
  { icon: GridViewOutlinedIcon, title: "Browse by series", text: "One-piece, two-piece, three-piece, flanged, sanitary and fire safe ranges.", cta: "Browse products", href: "/products" },
  { icon: LocalShippingOutlinedIcon, title: "Delivery & lead times", text: "UK stock, factory lead times and how delivery works.", cta: "Read more", href: "/delivery-information" },
];

const cardSx = {
  bgcolor: "#fff",
  borderRadius: "20px",
  border: "1px solid rgba(58,61,66,0.08)",
  boxShadow: "0 10px 40px rgba(58,61,66,0.05)",
};

export default function ContactPage() {
  return (
    <Box component="main" sx={{ bgcolor: "#fff", pb: { xs: 8, md: 12 } }}>
      <JsonLd data={contactPageSchema} />

      <ProductPageHero
        eyebrow="Contact"
        title="Kronox ball valve quotes and technical help"
        subtitle="Send us your requirements and we'll come back with the right Kronox series, datasheets, certificates and a price. UK stock and fast delivery."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Container maxWidth={false} sx={{ maxWidth: 1200, px: { xs: 2, md: 6 }, mt: { xs: 3, md: 6 }, display: "grid", gap: { xs: 2.5, md: 4 } }}>
        {/* Quick actions: most phone visitors just want to call or message */}
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(3, 1fr)", md: "repeat(3, 1fr) 1.4fr" }, gap: 1.25 }}>
          {QUICK_ACTIONS.map(({ icon: Icon, label, href, external }) => (
            <Box
              key={label}
              component="a"
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: "center",
                justifyContent: "center",
                gap: { xs: 0.5, sm: 1 },
                py: { xs: 1.5, md: 1.75 },
                borderRadius: "14px",
                bgcolor: "#fff",
                border: `1px solid ${KRONOX.line}`,
                boxShadow: "0 6px 18px rgba(58,61,66,0.06)",
                color: KRONOX.text,
                fontWeight: 700,
                fontSize: "0.9rem",
                textDecoration: "none",
                transition: "border-color 0.2s ease, color 0.2s ease, transform 0.2s ease",
                "&:hover": { borderColor: "primary.main", color: "primary.main", transform: "translateY(-2px)" },
              }}
            >
              <Icon sx={{ fontSize: 22, color: label === "WhatsApp" ? "#25D366" : "primary.main" }} />
              {label}
            </Box>
          ))}
          <Box
            component="a"
            href="#enquiry"
            sx={{
              gridColumn: { xs: "1 / -1", md: "auto" },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              py: { xs: 1.5, md: 1.75 },
              borderRadius: "14px",
              bgcolor: "primary.main",
              color: "#fff",
              fontWeight: 800,
              fontSize: "0.95rem",
              textDecoration: "none",
              boxShadow: "0 10px 24px rgba(224,57,62,0.28)",
              "&:hover": { bgcolor: "primary.dark" },
            }}
          >
            Send An Enquiry <SouthIcon sx={{ fontSize: 18 }} />
          </Box>
        </Box>

        {/* What to include */}
        <Reveal>
          <Box id="what-to-include" sx={{ ...cardSx, p: { xs: 2.5, md: 4 } }}>
            <Typography component="h2" sx={{ fontSize: { xs: "1.15rem", md: "1.4rem" }, fontWeight: 800, mb: 0.5 }}>
              What to include in your enquiry
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: { xs: "0.88rem", md: "1rem" }, mb: 2 }}>
              The more of these you can share, the faster we can quote.
            </Typography>
            <Box sx={{ display: { xs: "grid", sm: "flex" }, gridTemplateColumns: "1fr 1fr", flexWrap: "wrap", gap: 1 }}>
              {WHAT_TO_INCLUDE.map((item) => (
                <Box key={item} sx={{ display: "inline-flex", gap: 0.75, alignItems: "center", px: { xs: 1.25, sm: 1.5 }, py: 0.75, borderRadius: "999px", bgcolor: "#FBEBEC", border: "1px solid #F3D3D5", minWidth: 0 }}>
                  <CheckCircleIcon sx={{ color: "primary.main", fontSize: 16, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: { xs: "0.78rem", sm: "0.84rem" }, fontWeight: 600, color: "text.primary", lineHeight: 1.3 }}>{item}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Reveal>

        {/* Info panel + form */}
        <Box id="enquiry" sx={{ ...cardSx, overflow: "hidden", display: "grid", gridTemplateColumns: { xs: "1fr", md: "380px 1fr" }, scrollMarginTop: 96 }}>
          <Box
            id="details"
            sx={{
              // phones: the form comes first, the contact details after it
              order: { xs: 2, md: 1 },
              ...LIGHT_BANNER,
              // side panel: the site's light Kronox red (same as the page banners), no slash or angled panel
              backgroundColor: "#FBEBEC",
              backgroundImage: "none",
              borderBottom: "none",
              borderTop: `3px solid ${KRONOX.red}`,
              "&::before": { display: "none" },
              "&::after": { display: "none" },
              color: KRONOX.text,
              p: { xs: 3, md: 4.5 },
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* decorative rings (desktop only) */}
            <Box aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", top: -60, right: -60, width: 180, height: 180, borderRadius: "50%", bgcolor: "rgba(224,57,62,0.08)" }} />
            <Box aria-hidden sx={{ display: { xs: "none", md: "block" }, position: "absolute", bottom: -90, right: -40, width: 220, height: 220, borderRadius: "50%", border: "28px solid rgba(224,57,62,0.10)" }} />

            <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: KRONOX.steel, mb: 1.5, position: "relative" }}>
              Talk to our team
            </Typography>
            <Typography sx={{ fontSize: { xs: "1.3rem", md: "1.7rem" }, fontWeight: 800, lineHeight: 1.2, mb: 1.5, position: "relative" }}>
              Valve specialists for Kronox ball valves
            </Typography>
            <Typography sx={{ color: KRONOX.steel, lineHeight: 1.7, mb: { xs: 2.5, md: 4 }, position: "relative" }}>
              We&apos;ll come back with the right series, part numbers,
              certificates and a price.
            </Typography>

            <Box sx={{ display: "grid", gap: { xs: 1.75, md: 2.5 }, position: "relative" }}>
              {CONTACT_ROWS.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <Box sx={{ width: 40, height: 40, borderRadius: "10px", bgcolor: "#fff", color: "primary.main", display: "grid", placeItems: "center", flexShrink: 0, boxShadow: "0 4px 12px rgba(224,57,62,0.10)" }}>
                      <Icon sx={{ fontSize: 20 }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: "0.75rem", color: KRONOX.steel }}>{label}</Typography>
                      <Typography className={value.includes("@") ? "email" : undefined} sx={{ fontWeight: 600, lineHeight: 1.4 }}>{value}</Typography>
                    </Box>
                  </>
                );
                return href ? (
                  <Box key={label} component="a" href={href} sx={{ display: "flex", gap: 1.75, alignItems: "center", color: KRONOX.text, textDecoration: "none", "&:hover p:last-of-type": { textDecoration: "underline" } }}>
                    {inner}
                  </Box>
                ) : (
                  <Box key={label} sx={{ display: "flex", gap: 1.75, alignItems: "center" }}>{inner}</Box>
                );
              })}
            </Box>

            <Typography sx={{ mt: { xs: 3, md: "auto" }, pt: { xs: 2.5, md: 4 }, borderTop: "1px solid rgba(110,113,117,0.28)", fontSize: "0.85rem", lineHeight: 1.7, color: KRONOX.steel, position: "relative" }}>
              Genuine Kronox valves, full documentation, UK stock and UK-based
              support.
            </Typography>
          </Box>

          <Box sx={{ order: { xs: 1, md: 2 }, p: { xs: 2.5, md: 5 } }}>
            <ContactForm />
          </Box>
        </Box>

        {/* Before you enquire */}
        <Reveal>
          <Box id="related" sx={{ ...cardSx, p: { xs: 2.5, md: 4.5 } }}>
            <Typography component="h2" sx={{ fontSize: { xs: "1.15rem", md: "1.6rem" }, fontWeight: 800, mb: 0.5 }}>
              Before you enquire
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 3 }}>
              Most questions are answered on these pages.
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: { xs: 1.25, md: 2 } }}>
              {RESOURCES.map(({ icon: Icon, title, text, cta, href, external }) => {
                const tile = (
                  <Box
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      p: { xs: 1.75, md: 2.75 },
                      borderRadius: "16px",
                      border: "1px solid rgba(58,61,66,0.09)",
                      color: "text.primary",
                      transition: "border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease",
                      "&:hover": { borderColor: "primary.main", boxShadow: "0 12px 30px rgba(58,61,66,0.08)", transform: "translateY(-3px)" },
                      "&:hover .res-cta": { gap: 1 },
                    }}
                  >
                    <Box sx={{ width: { xs: 36, md: 42 }, height: { xs: 36, md: 42 }, borderRadius: "12px", bgcolor: "rgba(224,57,62,0.1)", display: "grid", placeItems: "center", mb: { xs: 1.25, md: 2 } }}>
                      <Icon sx={{ color: "primary.main", fontSize: 22 }} />
                    </Box>
                    <Typography sx={{ fontWeight: 800, mb: 0.75, fontSize: { xs: "0.92rem", sm: "1rem" }, lineHeight: 1.3 }}>{title}</Typography>
                    <Typography sx={{ display: { xs: "none", sm: "block" }, color: "text.secondary", fontSize: "0.88rem", lineHeight: 1.6, mb: 2, flex: 1 }}>{text}</Typography>
                    <Box className="res-cta" sx={{ mt: "auto", display: "flex", alignItems: "center", gap: 0.5, color: "primary.main", fontWeight: 700, fontSize: { xs: "0.82rem", sm: "0.9rem" }, transition: "gap 0.2s ease", whiteSpace: "nowrap" }}>
                      {cta} <ArrowForwardIcon sx={{ fontSize: 17 }} />
                    </Box>
                  </Box>
                );
                return external ? (
                  <a key={title} href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    {tile}
                  </a>
                ) : (
                  <Link key={title} href={href} style={{ textDecoration: "none" }}>
                    {tile}
                  </Link>
                );
              })}
            </Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
}
