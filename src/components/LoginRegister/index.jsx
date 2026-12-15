
import React, { useState } from "react";

import {
  Alert,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import fetchModel from "../../lib/fetchModelData";

const emptyRegisterForm = {
  login_name: "",
  password: "",
  confirm_password: "",
  first_name: "",
  last_name: "",
  location: "",
  description: "",
  occupation: "",
};

function LoginRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Login states
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Registration states
  const [registerForm, setRegisterForm] =
    useState({ ...emptyRegisterForm });

  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");
  const [registerLoading, setRegisterLoading] = useState(false);

  // Login handler
  async function handleLogin(event) {
    event.preventDefault();

    setLoginError("");
    setLoginLoading(true);

    try {
      const user = await login(loginName, loginPassword);

      navigate("/users/" + user._id, {
        replace: true,
      });
    } catch (error) {
      setLoginError(error.message || "Login failed");
    } finally {
      setLoginLoading(false);
    }
  }

  // Update registration form
  function handleRegisterChange(field, value) {
    setRegisterForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setRegisterError("");
    setRegisterSuccess("");
  }

  // Registration handler
  async function handleRegister(event) {
    event.preventDefault();

    setRegisterError("");
    setRegisterSuccess("");

    // Check whether passwords match
    if (registerForm.password !== registerForm.confirm_password) {
      setRegisterError("The two passwords do not match.");
      return;
    }

    if (!registerForm.password.trim()) {
      setRegisterError("Password cannot be empty.");
      return;
    }

    setRegisterLoading(true);

    try {
      const userData = {
        login_name: registerForm.login_name.trim(),
        password: registerForm.password,
        first_name: registerForm.first_name.trim(),
        last_name: registerForm.last_name.trim(),
        location: registerForm.location.trim(),
        description: registerForm.description.trim(),
        occupation: registerForm.occupation.trim(),
      };

      await fetchModel("/user", {
        method: "POST",
        body: JSON.stringify(userData),
      });

      setRegisterSuccess(
        "Registration successful! You can now login."
      );

      // Clear all registration fields
      setRegisterForm({ ...emptyRegisterForm });

    } catch (error) {
      setRegisterError(
        error.message || "Unable to register user."
      );
    } finally {
      setRegisterLoading(false);
    }
  }

  return (
    <Grid container spacing={3} sx={{ p: 2 }}>

      {/* Login section */}
      <Grid item xs={12} md={5}>
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Login
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Login name"
              value={loginName}
              onChange={(event) =>
                setLoginName(event.target.value)
              }
              required
              margin="normal"
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={loginPassword}
              onChange={(event) =>
                setLoginPassword(event.target.value)
              }
              required
              margin="normal"
            />

            {loginError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {loginError}
              </Alert>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={
                loginLoading ||
                !loginName.trim() ||
                !loginPassword
              }
              sx={{ mt: 2 }}
            >
              {loginLoading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </Paper>
      </Grid>

      {/* Registration section */}
      <Grid item xs={12} md={7}>
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Register
          </Typography>

          <form onSubmit={handleRegister}>
            <TextField
              fullWidth
              label="Login name"
              value={registerForm.login_name}
              onChange={(event) =>
                handleRegisterChange(
                  "login_name",
                  event.target.value
                )
              }
              required
              margin="dense"
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={registerForm.password}
              onChange={(event) =>
                handleRegisterChange(
                  "password",
                  event.target.value
                )
              }
              required
              margin="dense"
            />

            <TextField
              fullWidth
              label="Confirm password"
              type="password"
              value={registerForm.confirm_password}
              onChange={(event) =>
                handleRegisterChange(
                  "confirm_password",
                  event.target.value
                )
              }
              required
              margin="dense"
            />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First name"
                  value={registerForm.first_name}
                  onChange={(event) =>
                    handleRegisterChange(
                      "first_name",
                      event.target.value
                    )
                  }
                  required
                  margin="dense"
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last name"
                  value={registerForm.last_name}
                  onChange={(event) =>
                    handleRegisterChange(
                      "last_name",
                      event.target.value
                    )
                  }
                  required
                  margin="dense"
                />
              </Grid>
            </Grid>

            <TextField
              fullWidth
              label="Location"
              value={registerForm.location}
              onChange={(event) =>
                handleRegisterChange(
                  "location",
                  event.target.value
                )
              }
              margin="dense"
            />

            <TextField
              fullWidth
              label="Occupation"
              value={registerForm.occupation}
              onChange={(event) =>
                handleRegisterChange(
                  "occupation",
                  event.target.value
                )
              }
              margin="dense"
            />

            <TextField
              fullWidth
              label="Description"
              value={registerForm.description}
              onChange={(event) =>
                handleRegisterChange(
                  "description",
                  event.target.value
                )
              }
              multiline
              minRows={3}
              margin="dense"
            />

            {registerError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {registerError}
              </Alert>
            )}

            {registerSuccess && (
              <Alert severity="success" sx={{ mt: 2 }}>
                {registerSuccess}
              </Alert>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={registerLoading}
              sx={{ mt: 2 }}
            >
              {registerLoading
                ? "Registering..."
                : "Register Me"}
            </Button>
          </form>
        </Paper>
      </Grid>

    </Grid>
  );
}

export default LoginRegister;
