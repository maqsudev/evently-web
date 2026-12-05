import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api/client";
import { AlertBanner, EmptyState, LoadingState } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";
import {
  formatDateTime,
  formatEventStatus,
  formatEventType,
  formatSeats,
} from "../utils/format";

export function getRegistrationAction(event, user) {
  if (!user) {
    return {
      type: "login",
      label: "Yozilish uchun tizimga kiring",
      disabled: false,
      variant: "primary",
    };
  }

  if (event.is_registered) {
    return {
      type: "unregister",
      label: "Yozilishni bekor qilish",
      disabled: false,
      variant: "danger",
    };
  }

  if (event.status === "closed") {
    return {
      type: "disabled",
      label: "Ro‘yxatdan o‘tish yopilgan",
      disabled: true,
      variant: "secondary",
    };
  }

  if (event.is_finished) {
    return {
      type: "disabled",
      label: "Tadbir yakunlangan",
      disabled: true,
      variant: "secondary",
    };
  }

  if (event.available_seats === 0) {
    return {
      type: "disabled",
      label: "Bo‘sh joy qolmagan",
      disabled: true,
      variant: "secondary",
    };
  }

  return {
    type: "register",
    label: "Tadbirga yozilish",
    disabled: false,
    variant: "primary",
  };
}

function EventDetail() {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadEvent = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiRequest(`/api/v1/events/${id}/`);
      setEvent(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (!authLoading) {
      loadEvent();
    }
  }, [authLoading, loadEvent, user?.id]);

  async function handleAction() {
    if (!event) return;
    const action = getRegistrationAction(event, user);

    if (action.type === "login") {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }

    if (action.disabled) return;

    setActionError("");
    setActionSuccess("");
    setSubmitting(true);

    try {
      if (action.type === "register") {
        await apiRequest(`/api/v1/events/${id}/register/`, { method: "POST" });
        setActionSuccess("Tadbirga muvaffaqiyatli yozildingiz.");
      } else if (action.type === "unregister") {
        await apiRequest(`/api/v1/events/${id}/unregister/`, { method: "POST" });
        setActionSuccess("Tadbirga yozilishingiz bekor qilindi.");
      }

      const refreshed = await apiRequest(`/api/v1/events/${id}/`);
      setEvent(refreshed);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading || authLoading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <div>
        <Link to="/" className="back-link">
          ← Tadbirlarga qaytish
        </Link>
        <AlertBanner type="error" message={error} />
      </div>
    );
  }

  if (!event) {
    return (
      <div>
        <Link to="/" className="back-link">
          ← Tadbirlarga qaytish
        </Link>
        <EmptyState message="Tadbir topilmadi." />
      </div>
    );
  }

  const action = getRegistrationAction(event, user);
  const isClosed = event.status === "closed";

  return (
    <div>
      <Link to="/" className="back-link">
        ← Tadbirlarga qaytish
      </Link>

      <article className="card detail-card">
        <div className="event-card-badges">
          <span className="badge badge-type">{formatEventType(event.event_type)}</span>
          <span className={`badge ${isClosed ? "badge-closed" : "badge-open"}`}>
            {formatEventStatus(event.status)}
          </span>
          {event.is_finished && <span className="badge badge-closed">Yakunlangan</span>}
          {event.is_registered && (
            <span className="badge badge-registered">Siz yozilgansiz</span>
          )}
        </div>

        <h1 style={{ marginTop: 0, marginBottom: 12 }}>{event.title}</h1>

        {event.description && (
          <p className="detail-description">{event.description}</p>
        )}

        <div className="detail-grid">
          <div className="detail-item">
            <span className="muted">Boshlanish vaqti</span>
            <strong>{formatDateTime(event.start_at)}</strong>
          </div>
          <div className="detail-item">
            <span className="muted">Tugash vaqti</span>
            <strong>{formatDateTime(event.end_at)}</strong>
          </div>
          <div className="detail-item">
            <span className="muted">Manzil</span>
            <strong>{event.location || "—"}</strong>
          </div>
          <div className="detail-item">
            <span className="muted">Yozilganlar soni</span>
            <strong>{event.registered_count ?? 0}</strong>
          </div>
          <div className="detail-item">
            <span className="muted">Joylar</span>
            <strong>{formatSeats(event)}</strong>
          </div>
        </div>

        {actionError && <div className="error-box">{actionError}</div>}
        {actionSuccess && <div className="success-box">{actionSuccess}</div>}

        <div className="detail-actions">
          <button
            type="button"
            className={`btn btn-${action.variant}`}
            disabled={action.disabled || submitting}
            onClick={handleAction}
          >
            {submitting ? "Bajarilmoqda..." : action.label}
          </button>
        </div>
      </article>
    </div>
  );
}

export default EventDetail;
