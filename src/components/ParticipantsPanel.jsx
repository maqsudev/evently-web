import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import { formatDateTime } from "../utils/format";
import { AlertBanner, LoadingState } from "./Feedback";

const PAGE_SIZE = 10;

function ParticipantsPanel({ event, onClose }) {
  const [page, setPage] = useState(1);
  const [participants, setParticipants] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setPage(1);
  }, [event.id]);

  useEffect(() => {
    let active = true;

    async function loadParticipants() {
      try {
        setLoading(true);
        setError("");

        const data = await apiRequest(
          `/api/v1/events/${event.id}/participants/?page=${page}`
        );
        if (!active) return;

        if (Array.isArray(data)) {
          setParticipants(data);
          setTotalCount(data.length);
          setPrevious(null);
          setNext(null);
        } else {
          setParticipants(data?.results || []);
          setTotalCount(data?.count || 0);
          setPrevious(data?.previous || null);
          setNext(data?.next || null);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadParticipants();
    return () => {
      active = false;
    };
  }, [event.id, page]);

  return (
    <section className="card detail-card" style={{ marginTop: 20 }}>
      <div className="page-header" style={{ marginBottom: 12 }}>
        <div>
          <h2 style={{ margin: 0 }}>Qatnashuvchilar: {event.title}</h2>
          <p className="muted" style={{ margin: "4px 0 0" }}>
            Jami qatnashuvchilar: <strong>{totalCount}</strong>
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
          Yopish
        </button>
      </div>

      {loading && <LoadingState />}
      <AlertBanner type="error" message={error} />

      {!loading && !error && (
        participants.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>
            Hozircha bu tadbirga hech kim yozilmagan.
          </p>
        ) : (
          <>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>F.I.Sh.</th>
                    <th>Email</th>
                    <th>Telefon</th>
                    <th>Yozilgan vaqti</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map((p, index) => {
                    const rowNumber = (page - 1) * PAGE_SIZE + index + 1;
                    const fullName =
                      p.full_name ||
                      [p.first_name, p.last_name].filter(Boolean).join(" ") ||
                      "—";

                    return (
                      <tr key={p.id ?? `${p.email}-${rowNumber}`}>
                        <td>{rowNumber}</td>
                        <td>{fullName}</td>
                        <td>{p.email || "—"}</td>
                        <td>{p.phone_number || "—"}</td>
                        <td>{formatDateTime(p.registered_at)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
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
    </section>
  );
}

export default ParticipantsPanel;
