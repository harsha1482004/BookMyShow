import { MOVIES } from "../data/movies";

export default function Home({ navigate }) {
  return (
    <div>
      {/* Hero Banner */}
      <div style={{
        background: "#1c1506",
        padding: "4rem 2rem",
        textAlign: "center",
        borderBottom: "1px solid #3d2f0a",
      }}>
        <div style={{
          display: "inline-block",
          background: "#f59e0b",
          color: "#100d03",
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "2px",
          padding: "4px 12px",
          borderRadius: "20px",
          marginBottom: "1rem",
          textTransform: "uppercase",
        }}>Now Showing</div>
        <h1 style={{
          color: "#fde68a",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: 800,
          margin: "0 0 1rem",
          letterSpacing: "-1px",
          lineHeight: 1.1,
        }}>
          Book Your Perfect <br />
          <span style={{ color: "#f59e0b" }}>Cinema Experience</span>
        </h1>
        <p style={{ color: "#92751a", fontSize: "16px", marginBottom: "2rem" }}>
          Movies, Events, Sports — All in one place
        </p>
        <button
          onClick={() => navigate("movies")}
          style={{
            background: "#f59e0b",
            color: "#100d03",
            border: "none",
            padding: "14px 32px",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: 700,
            cursor: "pointer",
            letterSpacing: "-0.3px",
          }}
        >
          Browse Movies →
        </button>
      </div>

      {/* Featured Movies */}
      <div style={{ padding: "2.5rem 2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ color: "#fde68a", fontSize: "20px", fontWeight: 700, margin: 0, letterSpacing: "-0.5px" }}>
            Featured Movies
          </h2>
          <button
            onClick={() => navigate("movies")}
            style={{ background: "none", border: "none", color: "#f59e0b", cursor: "pointer", fontSize: "14px", fontWeight: 500 }}
          >
            See all →
          </button>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "1.5rem",
        }}>
          {MOVIES.slice(0, 6).map(movie => (
            <MovieCard key={movie.id} movie={movie} navigate={navigate} />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "1rem",
        padding: "0 2rem 3rem",
        maxWidth: "600px",
        margin: "0 auto",
      }}>
        {[
          { value: "100+", label: "Movies" },
          { value: "50+", label: "Theatres" },
          { value: "10K+", label: "Happy Users" },
        ].map(stat => (
          <div key={stat.label} style={{
            background: "#1c1506",
            border: "1px solid #3d2f0a",
            borderRadius: "12px",
            padding: "1.2rem",
            textAlign: "center",
          }}>
            <div style={{ color: "#f59e0b", fontSize: "24px", fontWeight: 800, letterSpacing: "-1px" }}>{stat.value}</div>
            <div style={{ color: "#92751a", fontSize: "13px", marginTop: "4px" }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MovieCard({ movie, navigate }) {
  return (
    <div
      onClick={() => navigate("booking", movie)}
      style={{
        background: "#1c1506",
        border: "1px solid #3d2f0a",
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "transform 0.2s, border-color 0.2s",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.borderColor = "#f59e0b";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "#3d2f0a";
      }}
    >
      <div style={{
        height: "240px",
        background: movie.color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "48px",
      }}>
        {movie.emoji}
      </div>
      <div style={{ padding: "12px" }}>
        <div style={{ color: "#fde68a", fontWeight: 600, fontSize: "14px", marginBottom: "4px", letterSpacing: "-0.3px" }}>
          {movie.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#92751a", fontSize: "12px" }}>{movie.genre}</span>
          <span style={{
            background: "#2a1a00",
            color: "#fbbf24",
            fontSize: "11px",
            fontWeight: 700,
            padding: "2px 8px",
            borderRadius: "4px",
          }}>⭐ {movie.rating}</span>
        </div>
      </div>
    </div>
  );
}