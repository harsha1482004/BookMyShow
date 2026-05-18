import { useState } from "react";

const THEATRES = [
  { id: 1, name: "PVR Cinemas", location: "Brigade Road" },
  { id: 2, name: "INOX Multiplex", location: "Mantri Mall" },
  { id: 3, name: "Cinepolis", location: "Forum Mall" },
  { id: 4, name: "Rajhans Cinema", location: "MG Road" },
];

const TIMES = ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"];
const SEAT_ROWS = ["A", "B", "C", "D", "E", "F"];
const SEATS_PER_ROW = 10;
const TICKET_PRICE = 250;
const PREBOOKED = new Set(["A1", "A2", "B5", "B6", "C3", "D7", "E1", "E2", "E3", "F9", "F10"]);

const A = "#f59e0b";       // accent gold
const AB = "#fbbf24";      // accent bright
const BG = "#100d03";      // page bg
const SURF = "#1c1506";    // surface
const SURF2 = "#261c07";   // surface 2
const BORD = "#3d2f0a";    // border
const TXT = "#fde68a";     // text primary
const TXTS = "#92751a";    // text secondary
const TXTD = "#5a4010";    // text dim

export default function BookingPage({ movie, navigate }) {
  const [step, setStep] = useState(1);
  const [theatre, setTheatre] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [booked, setBooked] = useState(false);

  if (!movie) {
    return (
      <div style={{ padding: "4rem 2rem", textAlign: "center", color: TXTS }}>
        No movie selected.{" "}
        <button onClick={() => navigate("movies")} style={{ color: A, background: "none", border: "none", cursor: "pointer", fontSize: "16px" }}>
          Browse movies →
        </button>
      </div>
    );
  }

  const toggleSeat = (seatId) => {
    if (PREBOOKED.has(seatId)) return;
    setSelectedSeats(prev =>
      prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
    );
  };

  const totalAmount = selectedSeats.length * TICKET_PRICE;

  const handleConfirm = () => {
    const booking = {
      id: Date.now(),
      movie: movie.title,
      theatre: theatre?.name,
      location: theatre?.location,
      date, time,
      seats: selectedSeats,
      amount: totalAmount,
    };
    const prev = JSON.parse(localStorage.getItem("bms_bookings") || "[]");
    localStorage.setItem("bms_bookings", JSON.stringify([...prev, booking]));
    setBooked(true);
  };

  if (booked) {
    return (
      <div style={{ padding: "4rem 2rem", textAlign: "center", maxWidth: "500px", margin: "0 auto" }}>
        <div style={{ fontSize: "64px", marginBottom: "1rem" }}>🎉</div>
        <h2 style={{ color: TXT, fontSize: "24px", fontWeight: 800, margin: "0 0 0.5rem" }}>Booking Confirmed!</h2>
        <p style={{ color: TXTS, fontSize: "15px", marginBottom: "2rem" }}>
          Your tickets for <strong style={{ color: TXT }}>{movie.title}</strong> at {theatre?.name} on {date} at {time} are confirmed.
        </p>
        <div style={{ background: SURF, border: `1px solid ${BORD}`, borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem", textAlign: "left" }}>
          <Row label="Movie" value={movie.title} />
          <Row label="Theatre" value={`${theatre?.name}, ${theatre?.location}`} />
          <Row label="Date & Time" value={`${date} at ${time}`} />
          <Row label="Seats" value={selectedSeats.join(", ")} />
          <Row label="Total Paid" value={`₹${totalAmount}`} highlight />
        </div>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button onClick={() => navigate("mybookings")} style={{ background: A, color: BG, border: "none", padding: "12px 24px", borderRadius: "8px", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}>
            My Bookings
          </button>
          <button onClick={() => navigate("movies")} style={{ background: SURF, color: TXT, border: `1px solid ${BORD}`, padding: "12px 24px", borderRadius: "8px", fontSize: "15px", cursor: "pointer" }}>
            Book Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem" }}>
      {/* Movie Info */}
      <div style={{ display: "flex", gap: "16px", alignItems: "center", marginBottom: "2rem" }}>
        <div style={{ width: "60px", height: "80px", background: movie.color, borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", flexShrink: 0 }}>
          {movie.emoji}
        </div>
        <div>
          <h2 style={{ color: TXT, fontSize: "22px", fontWeight: 800, margin: "0 0 4px", letterSpacing: "-0.5px" }}>{movie.title}</h2>
          <span style={{ color: TXTS, fontSize: "13px" }}>{movie.genre} • {movie.duration} • {movie.language}</span>
        </div>
      </div>

      {/* Step Indicator */}
      <div style={{ display: "flex", marginBottom: "2rem" }}>
        {["Select Theatre & Time", "Choose Seats", "Confirm"].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center" }}>
            <div style={{
              height: "4px",
              background: step > i + 1 ? A : step === i + 1 ? A : BORD,
              borderRadius: i === 0 ? "4px 0 0 4px" : i === 2 ? "0 4px 4px 0" : "0",
              marginBottom: "6px",
            }} />
            <span style={{ fontSize: "11px", color: step === i + 1 ? TXT : TXTD, fontWeight: step === i + 1 ? 600 : 400 }}>
              {s}
            </span>
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div>
          <Label>Select Theatre</Label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "1.5rem" }}>
            {THEATRES.map(t => (
              <div
                key={t.id}
                onClick={() => setTheatre(t)}
                style={{
                  background: SURF,
                  border: `1px solid ${theatre?.id === t.id ? A : BORD}`,
                  borderRadius: "10px",
                  padding: "14px",
                  cursor: "pointer",
                  transition: "border-color 0.15s",
                }}
              >
                <div style={{ color: TXT, fontWeight: 600, fontSize: "14px" }}>{t.name}</div>
                <div style={{ color: TXTS, fontSize: "12px", marginTop: "4px" }}>{t.location}</div>
              </div>
            ))}
          </div>

          <Label>Select Date</Label>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split("T")[0]}
            onChange={e => setDate(e.target.value)}
            style={{
              background: SURF, border: `1px solid ${BORD}`, borderRadius: "8px",
              color: TXT, padding: "10px 14px", fontSize: "14px",
              outline: "none", marginBottom: "1.5rem", colorScheme: "dark",
            }}
          />

          <Label>Select Show Time</Label>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "2rem" }}>
            {TIMES.map(t => (
              <button
                key={t}
                onClick={() => setTime(t)}
                style={{
                  background: time === t ? A : SURF,
                  color: time === t ? BG : TXTS,
                  border: time === t ? `1px solid ${A}` : `1px solid ${BORD}`,
                  padding: "8px 18px", borderRadius: "8px",
                  cursor: "pointer", fontSize: "14px", fontWeight: time === t ? 700 : 500,
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            disabled={!theatre || !date || !time}
            onClick={() => setStep(2)}
            style={{
              background: theatre && date && time ? A : BORD,
              color: theatre && date && time ? BG : TXTD,
              border: "none", padding: "12px 28px", borderRadius: "8px",
              fontSize: "15px", fontWeight: 700,
              cursor: theatre && date && time ? "pointer" : "not-allowed",
            }}
          >
            Continue →
          </button>
        </div>
      )}

      {/* Step 2: Seats */}
      {step === 2 && (
        <div>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ display: "inline-block", background: `${A}33`, width: "80%", height: "4px", borderRadius: "4px", marginBottom: "6px" }} />
            <div style={{ color: TXTD, fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase" }}>Screen</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "center", marginBottom: "2rem" }}>
            {SEAT_ROWS.map(row => (
              <div key={row} style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                <span style={{ color: TXTD, fontSize: "12px", width: "16px" }}>{row}</span>
                {Array.from({ length: SEATS_PER_ROW }, (_, i) => {
                  const seatId = `${row}${i + 1}`;
                  const isBooked = PREBOOKED.has(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  return (
                    <div
                      key={seatId}
                      onClick={() => toggleSeat(seatId)}
                      title={seatId}
                      style={{
                        width: "28px", height: "24px", borderRadius: "4px 4px 2px 2px",
                        background: isBooked ? SURF2 : isSelected ? A : SURF,
                        border: isBooked ? `1px solid ${BORD}` : isSelected ? `1px solid ${AB}` : `1px solid ${BORD}`,
                        cursor: isBooked ? "not-allowed" : "pointer",
                        transition: "background 0.1s",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "9px",
                        color: isBooked ? TXTD : isSelected ? BG : TXTD,
                      }}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginBottom: "2rem" }}>
            {[
              { color: SURF, border: BORD, label: "Available" },
              { color: A, border: AB, label: "Selected" },
              { color: SURF2, border: BORD, label: "Booked" },
            ].map(l => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "16px", height: "14px", background: l.color, border: `1px solid ${l.border}`, borderRadius: "3px" }} />
                <span style={{ color: TXTS, fontSize: "12px" }}>{l.label}</span>
              </div>
            ))}
          </div>

          {selectedSeats.length > 0 && (
            <div style={{ background: SURF, border: `1px solid ${BORD}`, borderRadius: "10px", padding: "14px 16px", marginBottom: "1.5rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: TXTS, fontSize: "13px" }}>{selectedSeats.length} seat(s): {selectedSeats.join(", ")}</span>
                <span style={{ color: A, fontWeight: 700, fontSize: "15px" }}>₹{totalAmount}</span>
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={() => setStep(1)} style={{ background: SURF, color: TXTS, border: `1px solid ${BORD}`, padding: "12px 24px", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}>← Back</button>
            <button
              disabled={selectedSeats.length === 0}
              onClick={() => setStep(3)}
              style={{
                background: selectedSeats.length > 0 ? A : BORD,
                color: selectedSeats.length > 0 ? BG : TXTD,
                border: "none", padding: "12px 28px", borderRadius: "8px",
                fontSize: "15px", fontWeight: 700,
                cursor: selectedSeats.length > 0 ? "pointer" : "not-allowed",
              }}
            >
              Continue →
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && (
        <div>
          <h3 style={{ color: TXT, fontSize: "18px", fontWeight: 700, margin: "0 0 1.5rem" }}>Booking Summary</h3>
          <div style={{ background: SURF, border: `1px solid ${BORD}`, borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem" }}>
            <Row label="Movie" value={movie.title} />
            <Row label="Theatre" value={`${theatre?.name}, ${theatre?.location}`} />
            <Row label="Date" value={date} />
            <Row label="Time" value={time} />
            <Row label="Seats" value={selectedSeats.join(", ")} />
            <div style={{ borderTop: `1px solid ${BORD}`, marginTop: "12px", paddingTop: "12px" }}>
              <Row label={`${selectedSeats.length} × ₹${TICKET_PRICE}`} value={`₹${totalAmount}`} highlight />
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px" }}>
            <button onClick={() => setStep(2)} style={{ background: SURF, color: TXTS, border: `1px solid ${BORD}`, padding: "12px 24px", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}>← Back</button>
            <button onClick={handleConfirm} style={{ background: A, color: BG, border: "none", padding: "12px 28px", borderRadius: "8px", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}>
              Confirm & Pay ₹{totalAmount}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Label({ children }) {
  return <div style={{ color: "#92751a", fontSize: "12px", fontWeight: 600, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "10px" }}>{children}</div>;
}

function Row({ label, value, highlight }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0" }}>
      <span style={{ color: "#92751a", fontSize: "14px" }}>{label}</span>
      <span style={{ color: highlight ? "#f59e0b" : "#fde68a", fontSize: "14px", fontWeight: highlight ? 700 : 400 }}>{value}</span>
    </div>
  );
}