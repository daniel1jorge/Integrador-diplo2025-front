
import { useState } from "react";
import { login } from "../api/authApi";
import { saveAuth, isAdmin } from "../services/authService";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(false);

    try {
      const res = await login(form);
      saveAuth(res.data);

      if (isAdmin()) {
        window.location.href = "/admin";
      } else {
        window.location.href = "/";
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError(true);
      }
    }
  };

  return (
    <form onSubmit={submit} className="register-form">
      <input
        //type="email"
        value={form.email}
        onChange={e => setForm({ ...form, email: e.target.value })}
        placeholder="Email"
      />
      <input
        type="password"
        value={form.password}
        onChange={e => setForm({ ...form, password: e.target.value })}
        placeholder="Password"
      />
      <button type="submit">Login</button>

      {error && (
        <h1>Login error!!! usuario o password fail.</h1>
      )}
    </form>
  );
}