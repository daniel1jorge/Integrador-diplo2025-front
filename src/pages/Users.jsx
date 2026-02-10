import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";

export default function Users() {
  const [users, setUsers] = useState([]);

  const load = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const remove = async (id) => {
    if (!window.confirm("Eliminar usuario?")) return;
    await deleteUser(id);
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="list-container">
      <h2>Usuarios</h2>

      <table border="0" cellPadding="5">
        <thead>
          <tr>
            <th>Email</th>
            <th>Nombre</th>
            <th>Roles</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.email}</td>
              <td>{u.firstName} {u.lastName}</td>
              <td>{u.roles.map(r => r.name).join(", ")}</td>
              <td>
                <button onClick={() => remove(u.id)}>Eliminar</button>
                <button onClick={() => remove(u.id)}>Modificar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}