import { Link } from "react-router-dom";
import "../CSS/Navbar.css";
import navLogo from "../assets/navLogoo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/home" className="logo">
          <img src={navLogo} alt="Logo" />
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/profile" className="nav-link">Profile</Link>
        <Link to="/exercise" className="nav-link">Exercises</Link>
        <Link to="/diet" className="nav-link">Diet</Link>
      </div>
    </nav>
  );
}
