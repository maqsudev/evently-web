import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user, refreshUser } = useAuth();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
  });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState("");

  const [telegramLink, setTelegramLink] = useState("");
  const [linkingTelegram, setLinkingTelegram] = useState(false);
  const [telegramError, setTelegramError] = useState("");

  useEffect(() => {
    if (user) {
      setForm({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone_number: user.phone_number || "",
      });
    }
  }, [user]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaveError("");
    setSaveSuccess("");
    setSaving(true);

    try {
      await apiRequest("/api/v1/auth/me/", {
        method: "PATCH",
        body: {
          first_name: form.first_name.trim(),
          last_name: form.last_name.trim(),
          phone_number: form.phone_number.trim(),
        },
      });
      await refreshUser();
      setSaveSuccess("Profil ma’lumotlari muvaffaqiyatli yangilandi.");
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleTelegramLink() {
    setTelegramError("");
    setLinkingTelegram(true);

    try {
      const data = await apiRequest("/api/v1/telegram/link/", {
        method: "POST",
      });

      if (data?.link) {
        setTelegramLink(data.link);
        window.open(data.link, "_blank", "noopener,noreferrer");
      } else {
        setTelegramError("Telegram havolasi olinmadi.");
      }
    } catch (err) {
      setTelegramError(err.message);
    } finally {
      setLinkingTelegram(false);
    }
  }

  return (
    <div className="profile-layout">
      <section className="card detail-card">
        <h1 style={{ marginTop: 0, marginBottom: 4 }}>Profil ma’lumotlari</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          Shaxsiy ma’lumotlaringizni tahrirlashingiz mumkin.
        </p>

        {saveError && <div className="error-box">{saveError}</div>}
        {saveSuccess && <div className="success-box">{saveSuccess}</div>}

        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="profile_email">Email (o‘zgartirilmaydi)</label>
              <input
                id="profile_email"
                type="email"
                value={user?.email || ""}
                disabled
              />
            </div>

            <div className="form-group">
              <label htmlFor="profile_role">Rol</label>
              <input
                id="profile_role"
                type="text"
                value={user?.role === "admin" ? "Admin" : "Foydalanuvchi"}
                disabled
              />
            </div>
          </div>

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

          <div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </button>
          </div>
        </form>
      </section>

      <section className="card detail-card">
        <h2 style={{ marginTop: 0, marginBottom: 4 }}>Telegram bildirishnomalari</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          Tadbirlar boshlanishidan oldin eslatmalar olish uchun Telegram botni ulang.
        </p>

        {telegramError && <div className="error-box">{telegramError}</div>}

        <div className="detail-actions">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={linkingTelegram}
            onClick={handleTelegramLink}
          >
            {linkingTelegram ? "Havola olinmoqda..." : "Telegram botni ulash"}
          </button>

          {telegramLink && (
            <a
              href={telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Telegramda ochish
            </a>
          )}
        </div>

        {telegramLink && (
          <p className="muted" style={{ marginBottom: 0, marginTop: 12 }}>
            Telegramda bot ochilgach, <strong>/start</strong> tugmasini bosing.
          </p>
        )}
      </section>
    </div>
  );
}

export default Profile;
