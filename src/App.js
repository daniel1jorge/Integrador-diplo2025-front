
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminRoute from "./components/AdminRoute";
import Logout from "./pages/Logout";
import UserPanel from "./pages/UserPanel";
import AdminPanel from "./pages/AdminPanel";
import Departments from "./pages/Departments";
import Bookings from "./pages/Bookings";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Users from "./pages/Users";

function App() {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<UserPanel />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/bookings" element={<Bookings />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPanel/>
            </AdminRoute>
          }
        />
        <Route
  path="/admin/users"
  element={
    <AdminRoute>
      <Users />
    </AdminRoute>
  }
/>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </>
  );
}

export default App;