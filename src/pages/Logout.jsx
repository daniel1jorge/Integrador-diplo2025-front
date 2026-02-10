
import { useEffect } from "react";
import { logout } from "../services/authService";

export default function Logout() {
  useEffect(() => {
    logout();
    window.location.href = "/login";
  }, []);

  return null;
}