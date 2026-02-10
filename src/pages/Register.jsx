
import { useState } from "react";
import { register } from "../api/authApi";
import "../index.css";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", password: ""
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    if (form.password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    

    setError("");
    await register({ ...form, roles: [ {name: "ROLE_USER" }] });
    alert("Usuario creado");
  };

  return (
    <form onSubmit={submit} className="register-form">
      <h2>Registro</h2>

      <input placeholder="Nombre"
        onChange={e=>setForm({...form,firstName:e.target.value})} />

      <input placeholder="Apellido"
        onChange={e=>setForm({...form,lastName:e.target.value})} />

      <input placeholder="Email"
        onChange={e=>setForm({...form,email:e.target.value})} />

      <input type="password" placeholder="Password"
        onChange={e=>setForm({...form,password:e.target.value})} />

      <input type="password" placeholder="Confirmar Password"
        onChange={e=>setConfirmPassword(e.target.value)} />

      {error && <p className="error">{error}</p>}

      <button>Registrar</button>
    </form>
  );
}