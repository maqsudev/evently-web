import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    first_name: "",
    last_name: "",
    phone_number: "",
    password: "",
    password_confirm: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/" replace />;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.password_confirm) {
      setError("Parollar mos kelmadi.");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        ...form,
        email: form.email.trim(),
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        phone_number: form.phone_number.trim(),
      });

      navigate("/login", {
        replace: true,
        state: {
          message: "Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi. Endi tizimga kiring.",
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-card card">
      <h1>Ro‘yxatdan o‘tish</h1>
      <p className="muted">Tadbirlarga yozilish uchun yangi hisob oching.</p>

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="first_name">Ism</label>
            <input
              id="first_name"
              name="first_name"
              type="text"
              required
              value={form.first_name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="last_name">Familiya</label>
            <input
              id="last_name"
              name="last_name"
              type="text"
              required
              value={form.last_name}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="ali@example.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone_number">Telefon raqam</label>
          <input
            id="phone_number"
            name="phone_number"
            type="tel"
            required
            placeholder="+998901234567"
            value={form.phone_number}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Parol (kamida 8 ta belgi)</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="password_confirm">Parolni tasdiqlang</label>
          <input
            id="password_confirm"
            name="password_confirm"
            type="password"
            required
            minLength={8}
            autoComplete="new-password"
            value={form.password_confirm}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Yuborilmoqda..." : "Ro‘yxatdan o‘tish"}
        </button>
      </form>

      <p className="muted" style={{ marginTop: 16, marginBottom: 0 }}>
        Allaqachon hisobingiz bormi? <Link to="/login">Kirish</Link>
      </p>
    </div>
  );
}

export default Register;
