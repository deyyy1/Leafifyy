import { useState, useMemo } from "react";
import { Box, Typography, Container, Grid, Chip, Stack } from "@mui/material";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { PRODUCTS } from "../data/data";

const CATEGORIES = ["All", "With handle", "Without handle"];

export default function ShopPage({ onAdd, setPage }) {
  const [category, setCategory] = useState("All");

  // useMemo prevents re-filtering on every unrelated render
  const filtered = useMemo(() => {
    return PRODUCTS.filter(
      (p) => (category === "All" || p.category === category)
    );
  }, [category]);

  return (
    <Box sx={{ pt: "68px" }}>
      <Container maxWidth="xl" sx={{ py: 6, px: { xs: 2, sm: 3 } }}>
        <Typography variant="h2" sx={{ mb: 0.5 }}>Shop</Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          All bags crafted from agricultural waste — zero deforestation, zero plastic.
        </Typography>

        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }} alignItems="center">
          <Typography fontWeight={700} color="text.secondary" fontSize="0.9rem">Category:</Typography>
          {CATEGORIES.map((c) => (
            <Chip
              key={c} label={c} onClick={() => setCategory(c)} clickable
              color={category === c ? "primary" : "default"}
              variant={category === c ? "filled" : "outlined"}
              sx={{ fontWeight: 600 }}
            />
          ))}
        </Stack>

        {filtered.length === 0 ? (
          <Box textAlign="center" py={8}>
            <Typography variant="h5" color="text.secondary">No products match your filters.</Typography>
          </Box>
        ) : (
          <Box sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 3,
          }}>
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAdd={onAdd}
                onClick={() => setPage(`detail-${p.id}`)}
              />
            ))}
          </Box>
        )}
      </Container>
      <Footer setPage={setPage} />
    </Box>
  );
}