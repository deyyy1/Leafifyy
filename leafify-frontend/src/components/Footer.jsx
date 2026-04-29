import { Box, Typography, Link, Divider, Stack } from "@mui/material";

// Only include links that your App.jsx actually handles
const LINKS = [
  { label: "Home", key: "home" },
  { label: "Shop", key: "shop" },
  { label: "Features", key: "features" },
];

export default function Footer({ setPage }) {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#1b5e20",
        color: "rgba(255,255,255,0.7)",
        py: 5, px: 3,
        textAlign: "center",
        mt: 8,
      }}
    >
      <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, color: "#fff", mb: 1 }}>
        Leafify
      </Typography>
      <Typography variant="body2" sx={{ maxWidth: 400, mx: "auto", mb: 3, lineHeight: 1.7, color: "rgba(255,255,255,0.75)" }}>
        Turning agricultural waste into beautiful, sustainable packaging. Every bag is a vote for the planet.
      </Typography>
      <Stack direction="row" spacing={2} justifyContent="center" flexWrap="wrap" sx={{ mb: 3 }}>
        {LINKS.map((link) => (
          <Link
            key={link.key}
            component="button"
            underline="none"
            onClick={() => {
                setPage(link.key);
                window.scrollTo(0, 0); // Always scroll to top on nav
            }}
            sx={{ color: "rgba(255,255,255,0.6)", fontSize: "0.87rem", "&:hover": { color: "#fff" }, cursor: "pointer" }}
          >
            {link.label}
          </Link>
        ))}
      </Stack>
      <Divider sx={{ borderColor: "rgba(255,255,255,0.12)", mb: 2 }} />
      <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.45)" }}>
        © 2026 Leafify · Made with 💚 for the planet · All bags crafted from 100% agricultural waste
      </Typography>
    </Box>
  );
}