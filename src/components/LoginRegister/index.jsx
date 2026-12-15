import React, { useState } from "react";

import {
  Alert,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function LoginRegister() {
  const [loginName, setLoginName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const user = await login(loginName);

      navigate("/users/" + user._id, {
        replace: true,
      });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Paper
      elevation={2}
      sx={{
        maxWidth: 400,
        margin: "40px auto",
        padding: 3,
      }}
    >
      <Typography variant="h5" sx={{ mb: 3 }}>
        Please Login
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Login name"
          value={loginName}
          onChange={(event) => {
            setLoginName(event.target.value);
            setError("");
          }}
          required
          autoFocus
          sx={{ mb: 2 }}
        />

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Button
          fullWidth
          type="submit"
          variant="contained"
          disabled={loading || !loginName.trim()}
        >
          {loading ? "Logging in..." : "Login"}
        </Button>
      </form>
    </Paper>
  );
}

export default LoginRegister;
