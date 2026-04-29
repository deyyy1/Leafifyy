import { useState, useMemo } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { lightTheme, darkTheme } from "./theme/theme";
import { CartProvider, useCart } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import DetailPage from "./pages/DetailPage";
import CartPage from "./pages/CartPage";
import FeaturesPage from "./pages/FeaturesPage";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import { PRODUCTS } from "./data/data";

function AppContent({ darkMode, setDarkMode }) {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const { dispatch } = useCart();

  const handleAdd = (product) => {
    dispatch({ type: "ADD", item: product });
    setToast(`${product.name} added to cart!`);
  };

  const handleCheckout = (customerData) => {
    setOrderData(customerData);
    setPage("success");
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (page === "home") return <HomePage setPage={setPage} onAdd={handleAdd} />;
    if (page === "shop") return <ShopPage onAdd={handleAdd} setPage={setPage} />;
    if (page === "cart") return <CartPage setPage={setPage} onCheckout={handleCheckout} />;
    if (page === "features") return <FeaturesPage setPage={setPage} />;
    if (page === "success") return <CheckoutSuccess setPage={setPage} orderData={orderData} />;
    
    if (page.startsWith("detail-")) {
      const id = parseInt(page.split("-")[1]);
      const product = PRODUCTS.find((p) => p.id === id);
      return <DetailPage product={product} onAdd={handleAdd} setPage={setPage} />;
    }
    return <HomePage setPage={setPage} onAdd={handleAdd} />;
  };

  return (
    <>
      <Navbar page={page} setPage={setPage} darkMode={darkMode} setDarkMode={setDarkMode} />
      {renderPage()}
      <Toast msg={toast} onDone={() => setToast(null)} />
    </>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useMemo(() => {
    const fontId = "google-fonts";
    if (!document.getElementById(fontId)) {
      const link = document.createElement("link");
      link.id = fontId;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  return (
    <CartProvider>
      <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
        <CssBaseline />
        <AppContent darkMode={darkMode} setDarkMode={setDarkMode} />
      </ThemeProvider>
    </CartProvider>
  );
}