
import { logout } from "../services/authService";

export default function LogoutButton() {
  return (
    <button onClick={() => {
      logout();
      window.location.href = "/login";
    }}>
      Logout
    </button>
  );
}