import { Box, Typography, Button, Grid, Container, Stack, Chip } from "@mui/material";
import Footer from "../components/Footer";
import { STATS } from "../data/data";

function StatItem({ stat }) {
  return (
    <Box sx={{
      textAlign: "center",
      py: { xs: 2.5, md: 4 },
      px: { xs: 1, md: 2 },
      borderRight: { md: "1px solid rgba(255,255,255,0.15)" },
      borderBottom: { xs: "1px solid rgba(255,255,255,0.15)", md: "none" },
      "&:last-child": { borderRight: "none", borderBottom: "none" },
      "&:nth-of-type(2)": { borderRight: { xs: "none", md: "1px solid rgba(255,255,255,0.15)" } },
    }}>
      <Typography sx={{ fontSize: { xs: "1.5rem", md: "2.5rem" }, mb: 0.5 }}>{stat.icon}</Typography>
      <Typography sx={{
        fontFamily: "'Playfair Display', serif",
        fontWeight: 700,
        color: "primary.contrastText",
        fontSize: { xs: "1.1rem", md: "2rem" },
        lineHeight: 1.2
      }}>
        {stat.value}
      </Typography>
      <Typography sx={{
        fontWeight: 600,
        color: "primary.contrastText",
        opacity: 0.85,
        fontSize: { xs: "0.6rem", md: "0.8rem" },
        textTransform: "uppercase",
        letterSpacing: 0.5,
        mt: 0.5
      }}>
        {stat.label}
      </Typography>
    </Box>
  );
}

export default function HomePage({ setPage }) {
  return (
    <Box sx={{ pt: "68px" }}>

      {/* HERO */}
      <Box sx={{
        bgcolor: "background.paper",
        py: { xs: 6, md: 14 },
        px: { xs: 3, md: 3 },
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <Box sx={{ position: "absolute", fontSize: { xs: "7rem", md: "12rem" }, opacity: 0.05, top: "-1rem", left: "-2rem", transform: "rotate(-20deg)", pointerEvents: "none" }}>🍃</Box>
        <Box sx={{ position: "absolute", fontSize: { xs: "7rem", md: "12rem" }, opacity: 0.05, bottom: "-1rem", right: "-2rem", transform: "rotate(15deg)", pointerEvents: "none" }}>🌿</Box>

        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 850, mx: "auto" }}>
          <Chip
            label="Sustainable Packaging Revolution"
            sx={{
              mb: { xs: 2, md: 3 },
              bgcolor: "rgba(46,125,50,0.12)",
              color: "primary.main",
              border: "1px solid rgba(46,125,50,0.25)",
              fontWeight: 700,
              fontSize: { xs: "0.65rem", md: "0.8rem" },
            }}
          />
          <Typography sx={{
            fontFamily: "'Playfair Display', serif",
            fontSize: { xs: "2rem", sm: "2.6rem", md: "4.2rem" },
            fontWeight: 700,
            lineHeight: 1.15,
            mb: { xs: 2, md: 3 },
            color: "text.primary",
          }}>
            Turning everyday packaging into a step toward a{" "}
            <Box component="span" sx={{ color: "primary.main" }}>greener future.</Box>
          </Typography>
          <Typography color="text.secondary" sx={{
            fontSize: { xs: "0.95rem", md: "1.2rem" },
            lineHeight: 1.7,
            mb: { xs: 3, md: 5 },
            maxWidth: 560,
            mx: "auto",
          }}>
            Eco-friendly paper bags handcrafted from natural agricultural waste—helping reduce deforestation, cut plastic use, and protect our ecosystems.
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => setPage("shop")}
            sx={{
              px: { xs: 4, md: 5 },
              py: { xs: 1.2, md: 1.8 },
              fontSize: { xs: "0.9rem", md: "1.1rem" },
              borderRadius: 10,
              boxShadow: "0 8px 25px rgba(46,125,50,0.25)",
            }}
          >
            Shop the Collection
          </Button>
        </Box>
      </Box>

      {/* STATS STRIP */}
      <Box sx={{ bgcolor: "primary.main" }}>
        <Container maxWidth="lg">
          <Grid container>
            {STATS.map((s, idx) => (
              <Grid item xs={6} md={3} key={s.label}
                sx={{
                  borderRight: { xs: idx % 2 === 0 ? "1px solid rgba(255,255,255,0.15)" : "none", md: idx < 3 ? "1px solid rgba(255,255,255,0.15)" : "none" },
                  borderBottom: { xs: idx < 2 ? "1px solid rgba(255,255,255,0.15)" : "none", md: "none" },
                }}
              >
                <StatItem stat={s} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* MISSION */}
      <Box sx={{ bgcolor: "background.default", py: { xs: 6, md: 12 }, px: { xs: 3, md: 3 }, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h2" sx={{ color: "text.primary", mb: 3, fontSize: { xs: "1.7rem", sm: "2.2rem", md: "3rem" } }}>
            The Leafify Mission
          </Typography>
          <Typography sx={{
            color: "text.secondary",
            fontSize: { xs: "0.95rem", md: "1.15rem" },
            lineHeight: 1.8,
            mb: 4,
          }}>
            Leafify was born from a simple belief: the packaging industry can be a force for good.
            By transforming agricultural byproducts—wheat straw, sugarcane pulp, and banana fiber—into premium bags,
            we close the loop between farming and commerce. We're creating a circular economy that rewards farmers
            and protects our forests.
          </Typography>
          <Stack direction="row" justifyContent="center" flexWrap="wrap" sx={{ gap: 1 }}>
            {["100% Tree-Free", "Plastic Neutral", "Support Rural Farmers", "Carbon Positive"].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                variant="outlined"
                sx={{
                  bgcolor: "background.paper",
                  color: "primary.main",
                  fontWeight: 700,
                  borderColor: "rgba(46,125,50,0.3)",
                  fontSize: { xs: "0.72rem", md: "0.85rem" },
                }}
              />
            ))}
          </Stack>
        </Container>
      </Box>

      <Footer setPage={setPage} />
    </Box>
  );
}