import { Box, Typography, Container, Grid, Paper, Button, Chip } from "@mui/material";
import Footer from "../components/Footer";
import { FEATURES } from "../data/data";


export default function FeaturesPage({ setPage }) {
  return (
    <Box sx={{ pt: "68px" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "background.paper", py: { xs: 7, md: 10 }, px: 3, textAlign: "center" }}>        <Container maxWidth="md">
          <Chip label="Sustainability Platform" color="primary" variant="outlined" sx={{ mb: 3, fontWeight: 700 }} />
          <Typography variant="h1" sx={{ fontSize: { xs: "2.2rem", md: "3.5rem" }, mb: 2 }}>
            The Complete <Box component="span" sx={{ color: "primary.main" }}>Eco Ecosystem</Box>
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: "1.1rem", lineHeight: 1.7 }}>
            From reusable deposits to community sharing — Leafify is more than a bag shop. It's a movement.
          </Typography>
        </Container>
      </Box>

      {/* Features Grid */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={3}>
          {FEATURES.map((f) => (
            <Grid item xs={12} sm={6} md={4} key={f.title}>
              <Paper elevation={0} sx={{ p: 3, height: "100%", border: "1.5px solid", borderColor: "divider", borderRadius: 4, transition: "all 0.2s", "&:hover": { borderColor: "primary.light", transform: "translateY(-4px)", boxShadow: "0 8px 32px rgba(30,80,30,0.12)" } }}>
                <Typography sx={{ fontSize: "2rem", mb: 1.5 }}>{f.icon}</Typography>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 0.5 }}>{f.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>{f.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

    

      

      <Footer setPage={setPage} />
    </Box>
  );
}