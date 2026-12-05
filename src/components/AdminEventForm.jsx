import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { toDateTimeLocalInput, toIsoDateTime } from "../utils/format";

const EMPTY_FORM = {
  title: "",
  description: "",
  event_type: "seminar",
  location: "",
  start_at: "",
  end_at: "",
  capacity: "20",
  unlimited: false,
};

function AdminEventForm({ editingEvent, onSaved, onCancel }) {
  const isEditing = Boolean(editingEvent);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    if (editingEvent) {
      const isUnlimited = editingEvent.capacity === null || editingEvent.capacity === undefined;
      setForm({
        title: editingEvent.title || "",
        description: editingEvent.description || "",
        event_type: editingEvent.event_type || "seminar",
        location: editingEvent.location || "",
        start_at: toDateTimeLocalInput(editingEvent.start_at),
        end_at: toDateTimeLocalInput(editingEvent.end_at),
        capacity: isUnlimited ? "" : String(editingEvent.capacity),
        unlimited: isUnlimited,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingEvent]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      event_type: form.event_type,
      location: form.location.trim(),
      start_at: toIsoDateTime(form.start_at),
      end_at: toIsoDateTime(form.end_at),
      capacity: form.unlimited ? null : Number(form.capacity),
    };

    try {
      if (isEditing) {
        await apiRequest(`/api/v1/events/${editingEvent.id}/`, {
          method: "PATCH",
          body: payload,
        });
      } else {
        await apiRequest("/api/v1/events/", {
          method: "POST",
          body: payload,
        });
      }
      onSaved(isEditing ? "Tadbir muvaffaqiyatli yangilandi." : "Yangi tadbir yaratildi.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card detail-card" style={{ marginBottom: 20 }}>
      <div className="page-header" style={{ marginBottom: 8 }}>
        <h2 style={{ margin: 0 }}>
          {isEditing ? `Tadbirni tahrirlash: ${editingEvent.title}` : "Yangi tadbir yaratish"}
        </h2>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
          Bekor qilish
        </button>
      </div>

      {error && <div className="error-box">{error}</div>}

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="ev_title">Tadbir nomi</label>
          <input
            id="ev_title"
            name="title"
            type="text"
            required
            value={form.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="ev_description">Tavsif</label>
          <textarea
            id="ev_description"
            name="description"
            rows={4}
            required
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ev_type">Tadbir turi</label>
            <select
              id="ev_type"
              name="event_type"
              value={form.event_type}
              onChange={handleChange}
            >
              <option value="seminar">Seminar</option>
              <option value="masterclass">Master-klass</option>
              <option value="training">Trening</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="ev_location">Manzil</label>
            <input
              id="ev_location"
              name="location"
              type="text"
              required
              value={form.location}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="ev_start">Boshlanish vaqti</label>
            <input
              id="ev_start"
              name="start_at"
              type="datetime-local"
              required
              value={form.start_at}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ev_end">Tugash vaqti</label>
            <input
              id="ev_end"
              name="end_at"
              type="datetime-local"
              required
              value={form.end_at}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row" style={{ alignItems: "end" }}>
          <div className="form-group">
            <label htmlFor="ev_capacity">Joylar soni</label>
            <input
              id="ev_capacity"
              name="capacity"
              type="number"
              min={1}
              required={!form.unlimited}
              disabled={form.unlimited}
              placeholder={form.unlimited ? "Cheklanmagan" : "Masalan: 30"}
              value={form.unlimited ? "" : form.capacity}
              onChange={handleChange}
            />
          </div>

          <div className="form-group" style={{ paddingBottom: 10 }}>
            <label className="checkbox-label">
              <input
                name="unlimited"
                type="checkbox"
                checked={form.unlimited}
                onChange={handleChange}
              />
              <span>Joylar soni cheklanmagan</span>
            </label>
          </div>
        </div>

        <div className="detail-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting
              ? "Saqlanmoqda..."
              : isEditing
                ? "O‘zgarishlarni saqlash"
                : "Tadbir yaratish"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Bekor qilish
          </button>
        </div>
      </form>
    </section>
  );
}

export default AdminEventForm;
