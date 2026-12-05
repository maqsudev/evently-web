import { Link } from "react-router-dom";
import {
  formatDateTime,
  formatEventStatus,
  formatEventType,
  formatSeats,
} from "../utils/format";

function EventCard({ event }) {
  const isClosed = event.status === "closed";

  return (
    <article className="card event-card">
      <div className="event-card-badges">
        <span className="badge badge-type">{formatEventType(event.event_type)}</span>
        <span className={`badge ${isClosed ? "badge-closed" : "badge-open"}`}>
          {formatEventStatus(event.status)}
        </span>
        {event.is_registered && (
          <span className="badge badge-registered">Siz yozilgansiz</span>
        )}
      </div>

      <h3 className="event-card-title">
        <Link to={`/events/${event.id}`}>{event.title}</Link>
      </h3>

      <div className="event-card-meta">
        <p>
          <strong>Vaqti:</strong> {formatDateTime(event.start_at)}
        </p>
        <p>
          <strong>Joy:</strong> {event.location || "—"}
        </p>
        <p>
          <strong>Joylar:</strong> {formatSeats(event)}
        </p>
      </div>

      <div className="event-card-footer">
        <Link to={`/events/${event.id}`} className="btn btn-secondary btn-sm">
          Batafsil
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
