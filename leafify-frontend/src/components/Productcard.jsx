import { Card, CardContent, CardActionArea, Box, Typography, Chip, IconButton } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

export default function ProductCard({ product, onAdd, onClick }) {
  return (
    <Card sx={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      <CardActionArea
        onClick={onClick}
        sx={{ display: "flex", flexDirection: "column", alignItems: "stretch", flex: 1, width: "100%" }}
      >
        <Box
          sx={{
            height: 180, display: "flex", alignItems: "center", justifyContent: "center",
            bgcolor: `${product.color}18`, position: "relative",
          }}
        >
          <Box
            component="img"
            src={product.main[0]}
            alt={product.name}
            sx={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain", p: 2 }}
          />
          {product.badge && (
            <Chip
              label={product.badge}
              size="small"
              color="primary"
              sx={{ position: "absolute", top: 12, right: 12, fontWeight: 700, fontSize: "0.7rem" }}
            />
          )}
        </Box>
        <CardContent sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, mb: 0.5, fontSize: "1.05rem" }}>
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: 1.5 }}>
            {product.desc}
          </Typography>
        </CardContent>
      </CardActionArea>

      <Box sx={{ mt: 'auto', px: 2, pb: 2, pt: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "primary.main" }}>
          ₱{product.price.toFixed(2)}
        </Typography>
        <IconButton
          color="primary"
          onClick={() => onAdd({ ...product, selectedSize: product.sizes?.[0] || null })}
          sx={{
            bgcolor: "primary.main",
            color: "#fff",
            "&:hover": { bgcolor: "primary.dark", transform: "scale(1.1)" },
            transition: "all 0.2s"
          }}
        >
          <AddIcon />
        </IconButton>
      </Box>
    </Card>
  );
}