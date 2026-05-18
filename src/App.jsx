import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import BookingPage from "./pages/BookingPage";
import MyBookings from "./pages/MyBookings";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const navigate = (p, movie = null) => {
    setPage(p);
    if (movie) setSelectedMovie(movie);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f0f", fontFamily: "'DM Sans', sans-serif" }}>
      <Navbar currentPage={page} navigate={navigate} />
      {page === "home" && <Home navigate={navigate} />}
      {page === "movies" && <Movies navigate={navigate} />}
      {page === "booking" && <BookingPage movie={selectedMovie} navigate={navigate} />}
      {page === "mybookings" && <MyBookings navigate={navigate} />}
    </div>
  );
}
