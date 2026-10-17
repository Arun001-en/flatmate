import { useState } from "react";

const API = "http://localhost:5000/api/auth";

export default function AuthForm({ onSuccess, onClose }) {
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [form, setForm] = useState({ name: "", email: "", password: "", college: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onSuccess?.(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
      }}
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff", color: "#111", padding: 24, borderRadius: 12,
          width: 340, display: "grid", gap: 12,
        }}
      >
        <h2 style={{ margin: 0 }}>{mode === "login" ? "Sign In" : "Sign Up"}</h2>

        {mode === "signup" && (
          <>
            <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
            <input name="college" placeholder="College (optional)" value={form.college} onChange={handleChange} />
          </>
        )}

        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password (min 6)" value={form.password} onChange={handleChange} required />

        {error && <p style={{ color: "crimson", margin: 0 }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>

        <button type="button" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "New here? Sign Up" : "Already have an account? Sign In"}
        </button>

        <button type="button" onClick={onClose}>Cancel</button>
      </form>
    </div>
  );
}