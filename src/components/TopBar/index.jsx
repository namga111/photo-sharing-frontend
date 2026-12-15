import React from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
} from "@mui/material";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import "./styles.css";
import { useAuth } from "../../context/AuthContext";

function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const pathname = location.pathname;

  let title = "";

  if (pathname === "/users") {
    title = "User List";
  } else if (pathname.startsWith("/users/")) {
    title = "User Detail";
  } else if (pathname.startsWith("/photos/")) {
    title = "User Photos";
  }

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Typography variant="h5" color="inherit">
          Photo Sharing
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Typography variant="h6" color="inherit" sx={{ mr: 3 }}>
          {title}
        </Typography>

        {user ? (
          <>
            <Typography color="inherit" sx={{ mr: 2 }}>
              Hi {user.first_name}
            </Typography>

            <Button
              color="inherit"
              variant="outlined"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </>
        ) : (
          <Typography color="inherit">
            Please Login
          </Typography>
        )}
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
