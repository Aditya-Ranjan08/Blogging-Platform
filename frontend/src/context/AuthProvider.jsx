import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";

const API_URL = "https://blogging-platform-backend-68er.onrender.com";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [blogs, setBlogs] = useState();
  const [profile, setProfile] = useState();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const storedToken = localStorage.getItem("jwt");
    if (storedToken) {
      axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
    }

    const fetchProfile = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/users/my-profile`, {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        });
        if (cancelled) return;
        setProfile(data.user);
        setIsAuthenticated(true);
      } catch (error) {
        if (cancelled) return;
        if (error.response?.status === 401 || error.response?.status === 404) {
          localStorage.removeItem("jwt");
          delete axios.defaults.headers.common.Authorization;
        }
        setProfile(undefined);
        setIsAuthenticated(false);
      } finally {
        if (!cancelled) setIsAuthLoading(false);
      }
    };

    const fetchBlogs = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/api/blogs/all-blogs`);
        if (!cancelled) setBlogs(data);
      } catch (error) {
        console.log(error);
        if (!cancelled) setBlogs([]);
      }
    };

    fetchProfile();
    fetchBlogs();
    return () => { cancelled = true; };
  }, []);

  return (
    <AuthContext.Provider value={{ blogs, profile, setProfile, isAuthenticated, setIsAuthenticated, isAuthLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
