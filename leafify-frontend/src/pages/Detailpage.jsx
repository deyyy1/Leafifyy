import { useState } from "react";
import { Box, Typography, Container, Button, Grid, Paper, Chip, Stack, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Footer from "../components/Footer";

function ProductImageCarousel({ product }) {
  const [imgIndex, setImgIndex] = useState(0);
  const images = product.images || [];

  return (
    <Box>
      <Paper
        elevation={0}
        sx={{
          border: "1px solid", borderColor: "divider", borderRadius: 4,
          height: 380, display: "flex", alignItems: "center", justifyContent: "center",
          bgcolor: `${product.color}18`, position: "relative", overflow: "hidden",
        }}
      >
        {images.length > 0 ? (
          <Box
            component="img"
            src={images[imgIndex]}
            alt={product.name}
            sx={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain", p: 2 }}
          />
        ) : (
          <Box
            component="img"
            src={product.main?.[0]}
            alt={product.name}
            sx={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain", p: 2 }}
          />
        )}

        {images.length > 1 && (
          <>
            <IconButton
              onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
              sx={{ position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", bgcolor: "white", boxShadow: 1, "&:hover": { bgcolor: "grey.100" } }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <IconButton
              onClick={() => setImgIndex((i) => (i + 1) % images.length)}
              sx={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", bgcolor: "white", boxShadow: 1, "&:hover": { bgcolor: "grey.100" } }}
            >
              <ChevronRightIcon />
            </IconButton>
          </>
        )}
      </Paper>

      {images.length > 1 && (
        <Stack direction="row" spacing={1} sx={{ mt: 2, justifyContent: "center", flexWrap: "wrap" }}>
          {images.map((src, i) => (
            <Box
              key={i}
              component="img"
              src={src}
              onClick={() => setImgIndex(i)}
              sx={{
                width: 64, height: 64, objectFit: "contain", borderRadius: 2, cursor: "pointer",
                border: "2px solid", borderColor: i === imgIndex ? "primary.main" : "divider",
                bgcolor: `${product.color}18`, p: 0.5,
                transition: "border-color 0.2s",
              }}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}

export default function DetailPage({ product, onAdd, setPage }) {
  const step = product?.category === "With handle" ? 10 : 50;
  const [qty, setQty] = useState(step);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);

  if (!product) return null;

  const sizes = product.sizes || [];

  return (
    <Box sx={{ pt: "68px" }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => setPage("shop")}
          sx={{ mb: 4 }}
          variant="outlined"
          color="primary"
        >
          Back to Shop
        </Button>

        <Grid container spacing={6} alignItems="flex-start">
          <Grid item xs={12} md={6}>
            <ProductImageCarousel product={product} />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 2 }}>
              {product.category} · {product.badge}
            </Typography>
            <Typography variant="h2" sx={{ mb: 2, lineHeight: 1.2 }}>{product.name}</Typography>
            <Typography color="text.secondary" sx={{ lineHeight: 1.8, mb: 2 }}>{product.desc}</Typography>

            <Typography variant="h3" color="primary" sx={{ mb: 3 }}>
              ₱{product.price.toFixed(2)}
              <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1, fontFamily: "'DM Sans', sans-serif" }}>
                / bag
              </Typography>
            </Typography>

            {/* Size Selection */}
            {sizes.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography fontWeight={600} sx={{ mb: 1 }}>
                  Size: <Typography component="span" color="primary" fontWeight={700}>{selectedSize}</Typography>
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {sizes.map((s) => (
                    <Box
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      sx={{
                        px: 2.5, py: 1,
                        border: "1.5px solid",
                        borderColor: selectedSize === s ? "primary.main" : "divider",
                        borderRadius: 2,
                        cursor: "pointer",
                        bgcolor: selectedSize === s ? "primary.main" : "transparent",
                        color: selectedSize === s ? "white" : "text.primary",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        transition: "all 0.15s",
                        "&:hover": {
                          borderColor: "primary.main",
                          bgcolor: selectedSize === s ? "primary.dark" : "rgba(46,125,50,0.06)",
                        },
                      }}
                    >
                      {s}
                    </Box>
                  ))}
                </Stack>
              </Box>
            )}

            <Chip
              label={`❗ ${product.ecoBenefit}`}
              sx={{ bgcolor: "rgba(46,125,50,0.1)", color: "red", fontWeight: 600, mb: 3 }}
            />

            <Paper elevation={0} sx={{ p: 2, mb: 3, background: "linear-gradient(135deg, #e8f5e9, #f1f8e9)", borderRadius: 3 }}>
              <Grid container spacing={2} textAlign="center">
                {[
                  { val: `🌳 ${product.treesPerUnit}`, label: "Trees Saved / Bag" },
                  { val: `♻️ ${product.wasteKg}kg`, label: "Waste Repurposed" },
                  { val: "🍃 100%", label: "Natural Materials" },
                ].map((item) => (
                  <Grid item xs={4} key={item.label}>
                    <Typography sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem", color: "primary.main" }}>
                      {item.val}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Paper
                elevation={0}
                sx={{ display: "flex", alignItems: "center", border: "1.5px solid", borderColor: "divider", borderRadius: 40, overflow: "hidden" }}
              >
                <IconButton size="small" onClick={() => setQty((q) => Math.max(step, q - step))} sx={{ color: "primary.main", borderRadius: 0 }}>
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={{ px: 1, fontWeight: 600 }}>{qty}</Typography>
                <IconButton size="small" onClick={() => setQty((q) => q + step)} sx={{ color: "primary.main", borderRadius: 0 }}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Paper>
              <Button
                variant="contained" size="large" fullWidth
                onClick={() => onAdd({ ...product, selectedSize, qty })}
                sx={{ py: 1.5 }}
                disabled={sizes.length > 0 && !selectedSize}
              >
                Add ({qty}) to Cart
              </Button>
            </Stack>

            <Paper elevation={0} sx={{ p: 2, bgcolor: "rgba(46,125,50,0.07)", borderRadius: 3 }}>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                By purchasing this bag, you help divert agricultural waste from burning, support rural farmers, and reduce demand for virgin tree pulp paper.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Footer setPage={setPage} />
    </Box>
  );
}