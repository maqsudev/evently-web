import { useEffect, useState } from "react";
import { apiRequest } from "../api/client";
import EventCard from "../components/EventCard";
import { AlertBanner, EmptyState, LoadingState } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";

const PAGE_SIZE = 10;

function Events() {
  const { user } = useAuth();

  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [eventType, setEventType] = useState("");
  const [status, setStatus] = useState("");
  const [upcomingOnly, setUpcomingOnly] = useState(false);
  const [ordering, setOrdering] = useState("start_at");
  const [page, setPage] = useState(1);

  const [events, setEvents] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [previous, setPrevious] = useState(null);
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();
        params.set("page", String(page));
        if (debouncedSearch) params.set("search", debouncedSearch);
        if (eventType) params.set("event_type", eventType);
        if (status) params.set("status", status);
        if (upcomingOnly) params.set("upcoming", "true");
        if (ordering) params.set("ordering", ordering);

        const data = await apiRequest(`/api/v1/events/?${params.toString()}`);
        if (!active) return;

        setEvents(data?.results || []);
        setTotalCount(data?.count || 0);
        setPrevious(data?.previous || null);
        setNext(data?.next || null);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadEvents();
    return () => {
      active = false;
    };
  }, [page, debouncedSearch, eventType, status, upcomingOnly, ordering, user?.id]);

  function handleFilterChange(setter) {
    return (e) => {
      setter(e.target.value);
      setPage(1);
    };
  }

  function handleUpcomingChange(e) {
    setUpcomingOnly(e.target.checked);
    setPage(1);
  }

  function handleResetFilters() {
    setSearchInput("");
    setDebouncedSearch("");
    setEventType("");
    setStatus("");
    setUpcomingOnly(false);
    setOrdering("start_at");
    setPage(1);
  }

  const hasActiveFilters = Boolean(
    searchInput || eventType || status || upcomingOnly || ordering !== "start_at"
  );
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 style={{ margin: 0 }}>Tadbirlar</h1>
          <p className="muted" style={{ margin: "4px 0 0" }}>
            Jami topilgan tadbirlar: <strong>{totalCount}</strong>
          </p>
        </div>
      </div>

      <section className="card filter-panel" aria-label="Tadbirlarni filtrlash">
        <div className="filter-grid">
          <div className="form-group">
            <label htmlFor="search">Qidiruv</label>
            <input
              id="search"
              type="search"
              placeholder="Sarlavha yoki tavsif..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="event_type">Tadbir turi</label>
            <select
              id="event_type"
              value={eventType}
              onChange={handleFilterChange(setEventType)}
            >
              <option value="">Barchasi</option>
              <option value="seminar">Seminar</option>
              <option value="masterclass">Master-klass</option>
              <option value="training">Trening</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Holati</label>
            <select
              id="status"
              value={status}
              onChange={handleFilterChange(setStatus)}
            >
              <option value="">Barchasi</option>
              <option value="open">Ochiq</option>
              <option value="closed">Yopiq</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="ordering">Saralash</label>
            <select
              id="ordering"
              value={ordering}
              onChange={handleFilterChange(setOrdering)}
            >
              <option value="start_at">Yaqinlashayotgan</option>
              <option value="-start_at">Kechroq boshlanadigan</option>
              <option value="-created_at">Eng yangi qo‘shilgan</option>
              <option value="created_at">Eng eski qo‘shilgan</option>
            </select>
          </div>
        </div>

        <div className="filter-actions">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={upcomingOnly}
              onChange={handleUpcomingChange}
            />
            <span>Faqat kelgusi tadbirlar</span>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleResetFilters}
            >
              Filtrlarni tozalash
            </button>
          )}
        </div>
      </section>

      {loading && <LoadingState />}
      <AlertBanner type="error" message={error} />

      {!loading && !error && (
        events.length === 0 ? (
          <EmptyState message="Hozircha tadbirlar topilmadi." />
        ) : (
          <>
            <div className="events-grid">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>

            <div className="pagination">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!previous || loading}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Oldingi
              </button>

              <span className="muted">
                Sahifa {page} / {totalPages}
              </span>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={!next || loading}
                onClick={() => setPage((p) => p + 1)}
              >
                Keyingi
              </button>
            </div>
          </>
        )
      )}
    </div>
  );
}

export default Events;
