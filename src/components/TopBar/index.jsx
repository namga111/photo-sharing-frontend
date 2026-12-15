import React, { useRef, useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import "./styles.css";

import { useAuth } from "../../context/AuthContext";
import fetchModel from "../../lib/fetchModelData";

function TopBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const fileInputRef = useRef(null);

  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState(null);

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

  // Open file picker
  function handleAddPhotoClick() {
    fileInputRef.current?.click();
  }

  // Upload selected image
  async function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const formData = new FormData();
    formData.append("photo", file);

    setUploading(true);

    try {
      const result = await fetchModel("/photos/new", {
        method: "POST",
        body: formData,
      });

      setNotice({
        severity: "success",
        message: "Photo uploaded successfully!",
      });

      // Navigate to the current user's photos
      navigate(
        `/photos/${user._id}?refresh=${Date.now()}`,
        {
          state: {
            uploadedPhotoId: result._id,
          },
        }
      );

    } catch (error) {
      console.error("Photo upload error:", error);

      setNotice({
        severity: "error",
        message: error.message || "Unable to upload photo.",
      });

    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <>
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Typography variant="h5" color="inherit">
            Photo Sharing
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Typography
            variant="h6"
            color="inherit"
            sx={{ mr: 2 }}
          >
            {title}
          </Typography>

          {user ? (
            <>
              <input
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: "none" }}
              />

              <Button
                color="inherit"
                variant="outlined"
                onClick={handleAddPhotoClick}
                disabled={uploading}
                sx={{ mr: 2 }}
              >
                {uploading ? "Uploading..." : "Add Photo"}
              </Button>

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

      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={4000}
        onClose={() => setNotice(null)}
      >
        {notice && (
          <Alert
            severity={notice.severity}
            onClose={() => setNotice(null)}
          >
            {notice.message}
          </Alert>
        )}
      </Snackbar>
    </>
  );
}

export default TopBar;
