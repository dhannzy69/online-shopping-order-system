import axios from "axios";
import { useState } from "react";

export default function AdminRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const register = async () => {
    await axios.post("http://localhost:8080/api/auth/register", {
      ...form,
      role: "ADMIN"
    });
    alert("✅ Admin created");
  };

  return (
    <div>
      <h2>Create Admin</h2>

      <input placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <button onClick={register}>Create Admin</button>
    </div>
  );
}
