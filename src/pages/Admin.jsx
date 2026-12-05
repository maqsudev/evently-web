import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import AdminEventForm from "../components/AdminEventForm";
import { AlertBanner, EmptyState, LoadingState } from "../components/Feedback";
import ParticipantsPanel from "../components/ParticipantsPanel";
import {
  formatDateTime,
  formatEventStatus,
  formatEventType,
  formatSeats,
} from "../utils/format";

function Admin() {
  const [page, setPage] = useState(1);
  const [events, setEvents] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionSuccess, setActionSuccess] = useState("");
  const [actionError, setActionError] = useState("");

  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [selectedEventForParticipants, setSelectedEventForParticipants] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest(
        `/api/v1/events/?page=${page}&ordering=-created_at`
      );
      setEvents(data?.results || []);
      setTotalCount(data?.count || 0);
      setPrevious(data?.previous || null);
      setNext(data?.next || null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  function handleOpenCreate() {
    setActionError("");
    setActionSuccess("");
    setEditingEvent(null);
    setFormOpen(true);
  }

  async function handleOpenEdit(event) {
    setActionError("");
    setActionSuccess("");
    setBusyId(event.id);

    try {
      const fullEvent = await apiRequest(`/api/v1/events/${event.id}/`);
      setEditingEvent(fullEvent);
      setFormOpen(true);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaved(message) {
    setFormOpen(false);
    setEditingEvent(null);
    setActionSuccess(message);
    await loadEvents();
  }

  async function handleCloseEvent(event) {
    if (
      !window.confirm(
        `"${event.title}" tadbirini yopmoqchimisiz? Yangi yozilishlar to‘xtatiladi.`
      )
    ) {
      return;
    }

    setActionError("");
    setActionSuccess("");
    setBusyId(event.id);

    try {
      await apiRequest(`/api/v1/events/${event.id}/close/`, { method: "POST" });
      setActionSuccess(`"${event.title}" tadbiri yopildi.`);
      await loadEvents();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteEvent(event) {
    if (
      !window.confirm(
        `"${event.title}" tadbirini o‘chirishni tasdiqlaysizmi? Bu amalni ortga qaytarib bo‘lmaydi.`
      )
    ) {
      return;
    }

    setActionError("");
    setActionSuccess("");
    setBusyId(event.id);

    try {
      await apiRequest(`/api/v1/events/${event.id}/`, { method: "DELETE" });
      if (selectedEventForParticipants?.id === event.id) {
        setSelectedEventForParticipants(null);
      }
      if (editingEvent?.id === event.id) {
        setFormOpen(false);
        setEditingEvent(null);
      }
      setActionSuccess(`"${event.title}" tadbiri o‘chirildi.`);
      await loadEvents();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ margin: 0 }}>Admin panel</h1>
          <p className="muted" style={{ margin: "4px 0 0" }}>
            Jami tadbirlar: <strong>{totalCount}</strong>
          </p>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleOpenCreate}>
          + Yangi tadbir
        </button>
      </div>

      <AlertBanner type="error" message={actionError} />
      <AlertBanner type="success" message={actionSuccess} />

      {formOpen && (
        <AdminEventForm
          editingEvent={editingEvent}
          onSaved={handleSaved}
          onCancel={() => {
            setFormOpen(false);
            setEditingEvent(null);
          }}
        />
      )}

      {loading && <LoadingState />}
      <AlertBanner type="error" message={error} />

      {!loading && !error && (
        events.length === 0 ? (
          <EmptyState message="Hozircha tadbirlar yo‘q." />
        ) : (
          <>
            <div className="card" style={{ padding: 0, overflow: "hidden" }}>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Tadbir</th>
                      <th>Turi</th>
                      <th>Boshlanishi</th>
                      <th>Holat</th>
                      <th>Joylar</th>
                      <th>Amallar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.map((event) => {
                      const isBusy = busyId === event.id;
                      const isClosed = event.status === "closed";

                      return (
                        <tr key={event.id}>
                          <td>
                            <Link to={`/events/${event.id}`} className="admin-event-link">
                              {event.title}
                            </Link>
                            <div className="muted">{event.location}</div>
                          </td>
                          <td>{formatEventType(event.event_type)}</td>
                          <td>{formatDateTime(event.start_at)}</td>
                          <td>
                            <span
                              className={`badge ${isClosed ? "badge-closed" : "badge-open"}`}
                            >
                              {formatEventStatus(event.status)}
                            </span>
                          </td>
                          <td>{formatSeats(event)}</td>
                          <td>
                            <div className="table-actions">
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                disabled={isBusy}
                                onClick={() => setSelectedEventForParticipants(event)}
                              >
                                Qatnashuvchilar
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                disabled={isBusy}
                                onClick={() => handleOpenEdit(event)}
                              >
                                Tahrirlash
                              </button>
                              {!isClosed && (
                                <button
                                  type="button"
                                  className="btn btn-secondary btn-sm"
                                  disabled={isBusy}
                                  onClick={() => handleCloseEvent(event)}
                                >
                                  Yopish
                                </button>
                              )}
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                disabled={isBusy}
                                onClick={() => handleDeleteEvent(event)}
                              >
                                O‘chirish
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {(previous || next) && (
              <div className="pagination">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!previous || loading}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  Oldingi
                </button>
                <span className="muted">Sahifa {page}</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={!next || loading}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Keyingi
                </button>
              </div>
            )}
          </>
        )
      )}

      {selectedEventForParticipants && (
        <ParticipantsPanel
          event={selectedEventForParticipants}
          onClose={() => setSelectedEventForParticipants(null)}
        />
      )}
    </div>
  );
}

export default Admin;
