export default function Toast({ message }) {
  return (
    <div className="toast" role="alert" aria-live="assertive">
      <span>✓</span>
      <span>{message}</span>
    </div>
  );
}
