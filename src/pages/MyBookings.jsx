import { useState } from "react";

const A = "#f59e0b";
const BG = "#100d03";
const SURF = "#1c1506";
const BORD = "#3d2f0a";
const TXT = "#fde68a";
const TXTS = "#92751a";

export default function MyBookings({ navigate }) {
  const [bookings, setBookings] = useState(
    JSON.parse(localStorage.getItem("bms_bookings") || "[]").reverse()
  );
  const [cancelId, setCancelId] = useState(null);

  const confirmCancel = (id) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("bms_bookings", JSON.stringify([...updated].reverse()));
    setCancelId(null);
  };

  if (bookings.length === 0) {
    return (
      <div style={{ padding: "4rem 2rem", textAlign: "center" }}>
        <div style={{ fontSize: "56px", marginBottom: "1rem" }}>🎟️</div>
        <h2 style={{ color: TXT, fontSize: "20px", fontWeight: 700, margin: "0 0 0.5rem" }}>No bookings yet</h2>
        <p style={{ color: TXTS, marginBottom: "2rem" }}>Your confirmed tickets will appear here.</p>
        <button
          onClick={() => navigate("movies")}
          style={{ background: A, color: BG, border: "none", padding: "12px 28px", borderRadius: "8px", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}
        >
          Browse Movies
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem" }}>
      <h2 style={{ color: TXT, fontSize: "22px", fontWeight: 700, margin: "0 0 1.5rem", letterSpacing: "-0.5px" }}>
        My Bookings
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {bookings.map((b) => (
          <div
            key={b.id}
            style={{
              background: SURF,
              border: `1px solid ${cancelId === b.id ? A : BORD}`,
              borderRadius: "12px",
              padding: "1.25rem 1.5rem",
              transition: "border-color 0.2s",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
              <div>
                <div style={{ color: TXT, fontWeight: 700, fontSize: "16px", marginBottom: "6px" }}>{b.movie}</div>
                <div style={{ color: TXTS, fontSize: "13px", marginBottom: "3px" }}>📍 {b.theatre}, {b.location}</div>
                <div style={{ color: TXTS, fontSize: "13px", marginBottom: "3px" }}>📅 {b.date} at {b.time}</div>
                <div style={{ color: TXTS, fontSize: "13px" }}>💺 {b.seats?.join(", ")}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ color: A, fontWeight: 800, fontSize: "18px" }}>₹{b.amount}</div>
                <div style={{ background: "#0f2a0f", color: "#4caf50", fontSize: "11px", fontWeight: 600, padding: "3px 10px", borderRadius: "4px", marginTop: "6px", marginBottom: "10px" }}>
                  ✓ Confirmed
                </div>
                {cancelId !== b.id && (
                  <button
                    onClick={() => setCancelId(b.id)}
                    style={{ background: "transparent", color: TXTS, border: `1px solid ${BORD}`, padding: "5px 14px", borderRadius: "6px", fontSize: "12px", cursor: "pointer", display: "block", marginLeft: "auto" }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = A; e.currentTarget.style.color = A; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = BORD; e.currentTarget.style.color = TXTS; }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            {cancelId === b.id && (
              <div style={{ marginTop: "14px", borderTop: `1px solid ${BORD}`, paddingTop: "14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ color: TXT, fontSize: "13px" }}>⚠️ Sure you want to cancel this booking?</span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    onClick={() => setCancelId(null)}
                    style={{ background: BG, color: TXTS, border: `1px solid ${BORD}`, padding: "6px 16px", borderRadius: "6px", fontSize: "13px", cursor: "pointer" }}
                  >
                    Keep
                  </button>
                  <button
                    onClick={() => confirmCancel(b.id)}
                    style={{ background: A, color: BG, border: "none", padding: "6px 16px", borderRadius: "6px", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                  >
                    Yes, Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("movies")}
        style={{ marginTop: "2rem", background: "transparent", color: A, border: `1px solid ${A}`, padding: "10px 24px", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
      >
        + Book More Tickets
      </button>
    </div>
  );
}