import "./App.css";

import React from "react";
import {
  Grid,
  Typography,
  Paper,
} from "@mui/material";

import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import TopBar from "./components/TopBar";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";
import LoginRegister from "./components/LoginRegister";

import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";

// Protect routes that require login
function ProtectedRoute({ children }) {
  const { user, isAuthReady } = useAuth();
  const location = useLocation();

  if (!isAuthReady) {
    return <Typography>Loading...</Typography>;
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}

function AppContent() {
  const { user, isAuthReady } = useAuth();

  if (!isAuthReady) {
    return <Typography>Loading application...</Typography>;
  }

  return (
    <div>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TopBar />
        </Grid>

        <div className="main-topbar-buffer" />

        <Grid item sm={3} xs={12}>
          <Paper className="main-grid-item">
            {user && <UserList />}
          </Paper>
        </Grid>

        <Grid item sm={9} xs={12}>
          <Paper className="main-grid-item">
            <Routes>
              {/* Login page */}
              <Route
                path="/login"
                element={
                  user ? (
                    <Navigate
                      to={"/users/" + user._id}
                      replace
                    />
                  ) : (
                    <LoginRegister />
                  )
                }
              />

              {/* Protected pages */}
              <Route
                path="/users"
                element={
                  <ProtectedRoute>
                    <UserList />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/users/:userId"
                element={
                  <ProtectedRoute>
                    <UserDetail />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/photos/:userId"
                element={
                  <ProtectedRoute>
                    <UserPhotos />
                  </ProtectedRoute>
                }
              />

              {/* Default page */}
              <Route
                path="/"
                element={
                  <Navigate
                    to={user ? "/users/" + user._id : "/login"}
                    replace
                  />
                }
              />

              {/* Redirect unknown routes */}
              <Route
                path="*"
                element={
                  <Navigate
                    to={user ? "/users/" + user._id : "/login"}
                    replace
                  />
                }
              />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
