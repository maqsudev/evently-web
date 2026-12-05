import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client";
import { AlertBanner, EmptyState, LoadingState } from "../components/Feedback";
import { formatDateTime } from "../utils/format";

const TABS = [
  { key: "active", label: "Faol" },
  { key: "cancelled", label: "Bekor qilingan" },
];

function MyRegistrations() {
  const [activeTab, setActiveTab] = useState("active");
  const [page, setPage] = useState(1);
  const [items, setItems] = useState([]);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadRegistrations() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          status: activeTab,
          page: String(page),
        });
        const data = await apiRequest(`/api/v1/me/registrations/?${params.toString()}`);
        if (!mounted) return;

        if (Array.isArray(data)) {
          setItems(data);
          setNext(null);
          setPrevious(null);
        } else {
          setItems(data?.results || []);
          setNext(data?.next || null);
          setPrevious(data?.previous || null);
        }
      } catch (err) {
        if (mounted) setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadRegistrations();
    return () => {
      mounted = false;
    };
  }, [activeTab, page]);

  function handleTabChange(tabKey) {
    setActiveTab(tabKey);
    setPage(1);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ margin: 0 }}>Mening tadbirlarim</h1>
          <p className="muted" style={{ margin: "4px 0 0" }}>
            Siz yozilgan tadbirlar ro‘yxati.
          </p>
        </div>
      </div>

      <div className="tabs" role="tablist" aria-label="Ro‘yxatdan o‘tish holati">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => handleTabChange(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading && <LoadingState />}
      <AlertBanner type="error" message={error} />

      {!loading && !error && (
        items.length === 0 ? (
          <EmptyState
            message={
              activeTab === "active"
                ? "Sizda hozircha faol tadbirlar yo‘q."
                : "Bekor qilingan tadbirlar topilmadi."
            }
          />
        ) : (
          <>
            <div className="events-grid">
              {items.map((reg) => {
                const ev = reg.event || {};
                const isCancelled = reg.status === "cancelled";

                return (
                  <article className="card event-card" key={reg.id}>
                    <div className="event-card-badges">
                      <span
                        className={`badge ${isCancelled ? "badge-closed" : "badge-open"}`}
                      >
                        {isCancelled ? "Bekor qilingan" : "Faol"}
                      </span>
                    </div>

                    <h3 className="event-card-title">
                      {ev.id ? (
                        <Link to={`/events/${ev.id}`}>{ev.title}</Link>
                      ) : (
                        ev.title || "Tadbir"
                      )}
                    </h3>

                    <div className="event-card-meta">
                      <p>
                        <strong>Vaqti:</strong> {formatDateTime(ev.start_at)}
                      </p>
                      <p>
                        <strong>Joy:</strong> {ev.location || "—"}
                      </p>
                      {reg.registered_at && (
                        <p>
                          <strong>Yozilgan sana:</strong>{" "}
                          {formatDateTime(reg.registered_at)}
                        </p>
                      )}
                    </div>

                    {ev.id && (
                      <div className="event-card-footer">
                        <Link
                          to={`/events/${ev.id}`}
                          className="btn btn-secondary btn-sm"
                        >
                          {isCancelled ? "Tadbirni ko‘rish" : "Batafsil / Bekor qilish"}
                        </Link>
                      </div>
                    )}
                  </article>
                );
              })}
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
    </div>
  );
}

export default MyRegistrations;
