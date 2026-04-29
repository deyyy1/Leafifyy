// components/ProductImageCarousel.jsx
import { useState } from "react";
import { Box, Paper, Stack, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export default function ProductImageCarousel({ product }) {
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
          <Typography fontSize="9rem">{product.main}</Typography>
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
        <Stack direction="row" spacing={1} sx={{ mt: 2, justifyContent: "center" }}>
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