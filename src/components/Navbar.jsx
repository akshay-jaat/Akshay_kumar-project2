import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <NavLink to="/">
          HotelStays
        </NavLink>
      </div>

      <ul className="nav-links">

        <li>
          <NavLink to="/">
            Home
          </NavLink>
        </li>

        <li>
          <NavLink to="/hotels">
            Hotels
          </NavLink>
        </li>

        <li>
          <NavLink to="/wishlist">
            Wishlist
          </NavLink>
        </li>

        <li>
          <NavLink to="/contact">
            Contact
          </NavLink>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;