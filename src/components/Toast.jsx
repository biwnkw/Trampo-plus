export default function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      id="toast-container"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      style={{
        position: "fixed",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10000
      }}
    >
      <div className="toast" style={{
        background: "#001F3F",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: 10,
        marginTop: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        fontSize: 16
      }}>
        {message}
      </div>
    </div>
  );
}
