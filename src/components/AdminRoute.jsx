
import { isAdmin } from "../services/authService";

export default function AdminRoute({ children }) {
  return isAdmin() ? children : <h3>Acceso denegado</h3>;
}
