export const EVENT_TYPE_LABELS = {
  seminar: "Seminar",
  masterclass: "Master-klass",
  training: "Trening",
};

export const EVENT_STATUS_LABELS = {
  open: "Ochiq",
  closed: "Yopilgan",
};

/**
 * ISO sana-vaqtni o'qishga qulay ko'rinishga (DD.MM.YYYY, HH:MM) keltiradi.
 */
export function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  const pad = (n) => String(n).padStart(2, "0");
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  return `${day}.${month}.${year}, ${hours}:${minutes}`;
}

export function formatEventType(type) {
  return EVENT_TYPE_LABELS[type] || type || "—";
}

export function formatEventStatus(status) {
  return EVENT_STATUS_LABELS[status] || status || "—";
}

export function formatSeats(event) {
  if (event.capacity === null || event.capacity === undefined) {
    return "Cheklanmagan";
  }
  const available = event.available_seats ?? 0;
  return `Qolgan joy: ${available} / ${event.capacity}`;
}

/**
 * ISO vaqtni <input type="datetime-local"> formatiga (YYYY-MM-DDTHH:MM) o'tkazadi.
 */
export function toDateTimeLocalInput(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const pad = (n) => String(n).padStart(2, "0");
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

/**
 * <input type="datetime-local"> qiymatini backend uchun ISO 8601 formatiga o'tkazadi.
 */
export function toIsoDateTime(localValue) {
  if (!localValue) return null;
  const date = new Date(localValue);
  if (Number.isNaN(date.getTime())) return localValue;
  return date.toISOString();
}
