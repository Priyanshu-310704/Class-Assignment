import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🎬 Movie Explorer
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add-movie">Add Movie</Link>
        <Link to="/my-movies">My Movies</Link>
      </div>
    </nav>
  );
}

export default Navbar;