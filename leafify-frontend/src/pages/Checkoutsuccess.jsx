import { useEffect } from "react";
import { Box, Typography, Container, Button, Stack, Paper } from "@mui/material";
import { useCart } from "../context/CartContext";

export default function CheckoutSuccess({ setPage, orderData }) {
  const { dispatch } = useCart();

  useEffect(() => {
    dispatch({ type: "CLEAR" });
  }, [dispatch]);

  return (
    <Box sx={{ pt: "68px", textAlign: "center" }}>
      <Container maxWidth="sm" sx={{ py: 12 }}>
        <Typography sx={{ fontSize: "5rem", mb: 2 }}>🎉</Typography>
        <Typography variant="h2" sx={{ mb: 2 }}>Order Confirmed!</Typography>
        <Typography variant="h5" color="primary" sx={{ mb: 2 }}>
          Thank you, {orderData?.name || "Eco Champion"}!
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 4 }}>
          We've sent a receipt to <strong>{orderData?.email}</strong>. Your sustainable bags will arrive in 3-5 days.
        </Typography>
        <Stack direction="row" spacing={2} justifyContent="center">
          <Button variant="contained" onClick={() => setPage("shop")}>Keep Shopping</Button>
          <Button variant="outlined" onClick={() => setPage("dashboard")}>View Dashboard</Button>
        </Stack>
      </Container>
    </Box>
  );
}