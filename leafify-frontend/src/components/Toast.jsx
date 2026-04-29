import { useEffect } from "react";
import { Snackbar, Alert } from "@mui/material";

export default function Toast({ msg, onDone }) {
  return (
    <Snackbar
      open={!!msg}
      autoHideDuration={2400}
      onClose={onDone}
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
    >
      <Alert onClose={onDone} severity="success" variant="filled" sx={{ fontWeight: 600 }}>
        ✅ {msg}
      </Alert>
    </Snackbar>
  );
}