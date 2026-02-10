
import { isAdmin, isAuthenticated } from "../services/authService";
import { Link } from "react-router-dom";

export default function Navbar() {
  const admin = isAdmin();

  const isLoggedIn = isAuthenticated();

  return (
    <nav className="navbar">
      <Link to="/">Rooms</Link>
      <Link to="/departments">Departments</Link>


      {admin && (
        <>
          <Link to="/bookings">Bookings</Link>
          <Link to="/admin/rooms">Manage Rooms</Link>
          <Link to="/admin/departments">Manage Departments</Link>
          <Link to="/admin/users">Users</Link>
        </>
      )}
    {isLoggedIn ? (
  <Link to="/logout" style={{ marginLeft: "auto" }}>
    Logout
  </Link>
) : (
  <div style={{ display: "flex", gap: "25px", marginLeft: "auto" }}>
    <Link to="/login">Login</Link>
    <Link to="/register">Register</Link>
  </div>
)}

    </nav>
  );
}