import { createTheme } from "@mui/material/styles";

const baseComponents = {
  MuiButton: {
    styleOverrides: {
      root: { borderRadius: 32, textTransform: "none", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, boxShadow: "none", "&:hover": { boxShadow: "none" } },
    },
  },
  MuiCard: { styleOverrides: { root: { borderRadius: 18, boxShadow: "0 4px 24px rgba(30,80,30,0.10)" } } },
  MuiChip: { styleOverrides: { root: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600 } } },
  MuiAppBar: { styleOverrides: { root: { boxShadow: "none" } } },
  MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
};

export const lightTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#2e7d32", light: "#43a047", dark: "#1b5e20", contrastText: "#fff" },
    secondary: { main: "#8d6e63", light: "#d7ccc8", dark: "#5d4037" },
    background: { default: "#fafaf5", paper: "#ffffff" },
    text: { primary: "#1a2e1a", secondary: "#3a5a3a" },
    divider: "#d7ccc8",
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: { fontFamily: "'Playfair Display', serif", fontWeight: 900 },
    h2: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h3: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h4: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h5: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h6: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: baseComponents,
});

export const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#43a047", light: "#66bb6a", dark: "#2e7d32", contrastText: "#fff" },
    secondary: { main: "#a1887f", light: "#d7ccc8", dark: "#6d4c41" },
    background: { default: "#0f1f0f", paper: "#162216" },
    text: { primary: "#e8f5e9", secondary: "#a5d6a7" },
    divider: "#2a3a2a",
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: { fontFamily: "'Playfair Display', serif", fontWeight: 900 },
    h2: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h3: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h4: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h5: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h6: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: baseComponents,
});