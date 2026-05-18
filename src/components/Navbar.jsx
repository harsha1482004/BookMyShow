export default function Navbar({ currentPage, navigate }) {
  return (
    <nav style={{
      background: "#1c1506",
      borderBottom: "1px solid #3d2f0a",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "60px",
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      <div
        onClick={() => navigate("home")}
        style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
      >
        <div style={{
          background: "#f59e0b",
          color: "#100d03",
          fontWeight: 800,
          fontSize: "18px",
          padding: "4px 10px",
          borderRadius: "6px",
          letterSpacing: "-0.5px",
        }}>BMS</div>
        <span style={{ color: "#fde68a", fontWeight: 600, fontSize: "15px", letterSpacing: "-0.3px" }}>
          BookMyShow
        </span>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        {[
          { label: "Home", key: "home" },
          { label: "Movies", key: "movies" },
          { label: "My Bookings", key: "mybookings" },
        ].map(({ label, key }) => (
          <button
            key={key}
            onClick={() => navigate(key)}
            style={{
              background: currentPage === key ? "#f59e0b" : "transparent",
              color: currentPage === key ? "#100d03" : "#c9a84c",
              border: "none",
              padding: "6px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: currentPage === key ? 700 : 500,
              fontSize: "14px",
              transition: "all 0.2s",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}