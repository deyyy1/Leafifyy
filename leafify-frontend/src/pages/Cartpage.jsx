import { useState } from "react";
import { Box, Typography, Container, Button, Grid, Paper, Stack, IconButton, TextField, Divider, Select, MenuItem, FormControl } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { cart, dispatch } = useCart();

  const getStep = (item) => item.category === "With handle" ? 10 : 50;

  const handleDecrement = () => {
    const step = getStep(item);
    if (item.qty > step) dispatch({ type: "UPDATE_QTY", id: item.id, selectedSize: item.selectedSize, qty: item.qty - step });
    else dispatch({ type: "REMOVE", id: item.id, selectedSize: item.selectedSize });
  };

  const handleSizeChange = (newSize) => {
    const existing = cart.find((i) => i.id === item.id && i.selectedSize === newSize);
    if (existing) {
      // Merge: add current qty into the existing one, remove current
      dispatch({ type: "UPDATE_QTY", id: item.id, selectedSize: newSize, qty: existing.qty + item.qty });
      dispatch({ type: "REMOVE", id: item.id, selectedSize: item.selectedSize });
    } else {
      dispatch({ type: "CHANGE_SIZE", id: item.id, oldSize: item.selectedSize, newSize });
    }
  };

  return (
    <Paper elevation={0} sx={{ p: 2, mb: 2, border: "1px solid", borderColor: "divider", borderRadius: 3, display: "flex", alignItems: "center", gap: 2 }}>
      <Box sx={{ width: 64, height: 64, borderRadius: 2, bgcolor: `${item.color}28`, overflow: "hidden", flexShrink: 0 }}>
        <Box
          component="img"
          src={item.main[0]}
          alt={item.name}
          sx={{ width: "100%", height: "100%", objectFit: "contain", p: 0.5 }}
        />
      </Box>

      <Box sx={{ flex: 1 }}>
        <Typography fontWeight={600}>{item.name}</Typography>
        {item.sizes?.length > 0 && (
          <FormControl size="small" sx={{ mt: 0.5, minWidth: 100 }}>
            <Select
              value={item.selectedSize || ""}
              onChange={(e) => handleSizeChange(e.target.value)}
              sx={{ fontSize: "0.8rem", height: 28 }}
            >
              {item.sizes.map((s) => (
                <MenuItem key={s} value={s} sx={{ fontSize: "0.8rem" }}>{s}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      </Box>

      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Paper elevation={0} sx={{ display: "flex", alignItems: "center", border: "1.5px solid", borderColor: "divider", borderRadius: 32 }}>
          <IconButton size="small" onClick={handleDecrement} sx={{ color: "primary.main" }}>
            {item.qty <= getStep(item) ? <DeleteIcon fontSize="small" /> : <RemoveIcon fontSize="small" />}</IconButton>
          <Typography sx={{ px: 1.5, fontWeight: 600 }}>{item.qty}</Typography>
          <IconButton
            size="small"
            onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, selectedSize: item.selectedSize, qty: item.qty + getStep(item) })}
            sx={{ color: "primary.main" }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Paper>
        <Typography sx={{ fontWeight: 700, color: "primary.main", minWidth: 60, textAlign: "right" }}>
          ₱{(item.price * item.qty).toFixed(2)}
        </Typography>
      </Stack>
    </Paper>
  );
}

export default function CartPage({ setPage, onCheckout }) {
  const { cart } = useCart();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", address: "" });  const [errors, setErrors] = useState({});
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 0 ? 70 : 0;
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleCheckout = () => {
    const newErrors = {
      name: !formData.name.trim(),
      email: !isValidEmail(formData.email.trim()),
      phone: !formData.phone.trim() || formData.phone.length < 7,
      address: !formData.address.trim(),
    };
    setErrors(newErrors);
    if (!Object.values(newErrors).some((v) => v)) onCheckout(formData);
  };

  if (cart.length === 0) {
    return (
      <Container sx={{ py: 12, textAlign: "center" }}>
        <Typography variant="h3" sx={{ mb: 4 }}>Your cart is empty</Typography>
        <Button variant="contained" onClick={() => setPage("shop")}>Browse Products</Button>
      </Container>
    );
  }

  return (
    <Box sx={{ pt: "68px" }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h2" sx={{ mb: 4 }}>Your Cart</Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            {cart.map((item) => (
              <CartItem key={`${item.id}-${item.selectedSize}`} item={item} />
            ))}
          </Grid>
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: 3,minWidth:"500px", border: "1px solid", borderColor: "divider", borderRadius: 4, position: "sticky", top: 80 }}>
              <Typography variant="h5" sx={{ mb: 3 }}>Summary</Typography>
              <Stack spacing={2} sx={{ mb: 3 }}>
                <TextField
                  label="Full Name" fullWidth error={errors.name}
                  helperText={errors.name ? "Name is required" : ""}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <TextField
                  label="Email" fullWidth error={errors.email}
                  helperText={errors.email ? "Enter a valid email address" : ""}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <TextField
                  label="Contact Number" fullWidth error={errors.phone}
                  helperText={errors.phone ? "Enter a valid contact number" : ""}
                  value={formData.phone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    setFormData({ ...formData, phone: val });
                  }}
                  inputProps={{ inputMode: "numeric" }}
                />
                <TextField
                  label="Address" fullWidth multiline rows={2} error={errors.address}
                  helperText={errors.address ? "Address is required" : ""}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </Stack>
              <Divider sx={{ my: 2 }} />
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography color="text.secondary">Subtotal</Typography>
                  <Typography color="text.secondary">₱{subtotal.toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography color="text.secondary">Shipping</Typography>
                  <Typography color="text.secondary">₱{shipping.toFixed(2)}</Typography>
                </Box>
                <Divider />
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography fontWeight={700} variant="h6">Total</Typography>
                  <Typography variant="h5" color="primary" fontWeight={700}>
                    ₱{(subtotal + shipping).toFixed(2)}
                  </Typography>
                </Box>
              </Stack>
              <Button variant="contained" fullWidth size="large" onClick={handleCheckout}>
                Place Order
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
      <Footer setPage={setPage} />
    </Box>
  );
}