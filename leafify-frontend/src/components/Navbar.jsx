import { useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, IconButton, Badge,
  Box, Drawer, List, ListItem, ListItemButton, ListItemText, useMediaQuery, useTheme,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import MenuIcon from "@mui/icons-material/Menu";
import { useCart } from "../context/CartContext";

const NAV_LINKS = [
  { label: "Home", key: "home" },
  { label: "Shop", key: "shop" },
  { label: "Features", key: "features" },
];

export default function Navbar({ page, setPage, darkMode, setDarkMode }) {
  const { cart } = useCart();
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          bgcolor: darkMode ? "rgba(15,31,15,0.92)" : "rgba(250,250,245,0.92)",
          backdropFilter: "blur(16px)",
          borderBottom: `1px solid ${darkMode ? "rgba(67,160,71,0.15)" : "rgba(46,125,50,0.1)"}`,
          color: "text.primary",
        }}
      >
        <Toolbar sx={{ gap: 1, minHeight: 68 }}>
          <Typography
            variant="h5"
            sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, color: "primary.main", cursor: "pointer", mr: 2 }}
            onClick={() => setPage("home")}
          >
            Leafify
          </Typography>

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 0.5, flex: 1 }}>
              {NAV_LINKS.map((l) => (
                <Button
                  key={l.key}
                  onClick={() => setPage(l.key)}
                  sx={{
                    borderRadius: 2,
                    color: page === l.key ? "primary.main" : "text.secondary",
                    bgcolor: page === l.key ? "rgba(46,125,50,0.1)" : "transparent",
                    fontWeight: page === l.key ? 700 : 500,
                    "&:hover": { bgcolor: "rgba(46,125,50,0.08)", color: "primary.main" },
                  }}
                >
                  {l.label}
                </Button>
              ))}
            </Box>
          )}

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, ml: "auto" }}>
            <IconButton onClick={() => setDarkMode((d) => !d)} sx={{ color: "text.secondary" }}>
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
            <Button
              variant="contained"
              startIcon={<Badge badgeContent={cartCount} color="error"><ShoppingCartIcon /></Badge>}
              onClick={() => setPage("cart")}
              sx={{ borderRadius: 32, px: 2.5 }}
            >
              Cart
            </Button>
            {isMobile && (
              <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: "text.secondary" }}>
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240, pt: 2 }}>
          <List>
            {NAV_LINKS.map((l) => (
              <ListItem key={l.key} disablePadding>
                <ListItemButton onClick={() => { setPage(l.key); setDrawerOpen(false); }}>
                  <ListItemText primary={l.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}