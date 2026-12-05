export function LoadingState({ message = "Yuklanmoqda..." }) {
  return (
    <div className="card loading-box" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export function EmptyState({ message = "Ma’lumot topilmadi." }) {
  return (
    <div className="card empty-box">
      <p style={{ margin: 0 }}>{message}</p>
    </div>
  );
}

export function AlertBanner({ type = "error", message }) {
  if (!message) return null;
  const className = type === "success" ? "success-box" : "error-box";
  return (
    <div className={className} role={type === "error" ? "alert" : "status"}>
      {message}
    </div>
  );
}
