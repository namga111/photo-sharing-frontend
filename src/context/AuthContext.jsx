import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import fetchModel from "../lib/fetchModelData";

const AuthContext = createContext(null);

function getSavedUser() {
  try {
    return JSON.parse(
      sessionStorage.getItem("photoAppUser")
    );
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  // Restore login information when the app starts
  useEffect(() => {
    const token = sessionStorage.getItem("photoAppToken");
    const savedUser = getSavedUser();

    if (!token || !savedUser?._id) {
      sessionStorage.removeItem("photoAppToken");
      sessionStorage.removeItem("photoAppUser");
      setIsAuthReady(true);
      return;
    }

    let active = true;

    // Verify the saved token using a protected API
    fetchModel("/user/" + savedUser._id)
      .then((profile) => {
        if (active) {
          setUser({
            ...savedUser,
            ...profile,
          });
        }
      })
      .catch(() => {
        sessionStorage.removeItem("photoAppToken");
        sessionStorage.removeItem("photoAppUser");

        if (active) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) {
          setIsAuthReady(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Login
  async function login(loginName) {
    const data = await fetchModel("/admin/login", {
      method: "POST",
      body: JSON.stringify({
        login_name: loginName.trim(),
      }),
    });

    if (!data.token) {
      throw new Error("Login response does not contain a token");
    }

    const authenticatedUser = {
      _id: data._id,
      login_name: data.login_name,
      first_name: data.first_name,
      last_name: data.last_name,
    };

    sessionStorage.setItem("photoAppToken", data.token);
    sessionStorage.setItem(
      "photoAppUser",
      JSON.stringify(authenticatedUser)
    );

    setUser(authenticatedUser);

    return authenticatedUser;
  }

  // Logout
  async function logout() {
    try {
      await fetchModel("/admin/logout", {
        method: "POST",
      });
    } finally {
      sessionStorage.removeItem("photoAppToken");
      sessionStorage.removeItem("photoAppUser");
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthReady,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
