import { useState } from "react";
import { MOVIES } from "../data/movies";

const GENRES = ["All", "Action", "Comedy", "Drama", "Sci-Fi", "Horror", "Romance"];

export default function Movies({ navigate }) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const filtered = MOVIES.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
    const matchGenre = genre === "All" || m.genre === genre;
    return matchSearch && matchGenre;
  });

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ color: "#fde68a", fontSize: "22px", fontWeight: 700, margin: "0 0 1.5rem", letterSpacing: "-0.5px" }}>
        Now Showing
      </h2>

      <input
        type="text"
        placeholder="🔍  Search movies..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "#1c1506",
          border: "1px solid #3d2f0a",
          borderRadius: "8px",
          color: "#fde68a",
          padding: "10px 14px",
          fontSize: "14px",
          outline: "none",
          marginBottom: "1rem",
          boxSizing: "border-box",
        }}
      />

      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "2rem" }}>
        {GENRES.map(g => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            style={{
              background: genre === g ? "#f59e0b" : "#1c1506",
              color: genre === g ? "#100d03" : "#92751a",
              border: genre === g ? "1px solid #f59e0b" : "1px solid #3d2f0a",
              padding: "6px 14px",
              borderRadius: "20px",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: genre === g ? 700 : 500,
              transition: "all 0.15s",
            }}
          >
            {g}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ color: "#92751a", textAlign: "center", padding: "4rem 0", fontSize: "16px" }}>
          No movies found.
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: "1.5rem",
        }}>
          {filtered.map(movie => (
            <div
              key={movie.id}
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
                fontSize: "52px",
              }}>
                {movie.emoji}
              </div>
              <div style={{ padding: "12px" }}>
                <div style={{ color: "#fde68a", fontWeight: 600, fontSize: "14px", marginBottom: "4px" }}>
                  {movie.title}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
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
                <div style={{ color: "#5a4010", fontSize: "11px" }}>{movie.duration} • {movie.language}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}