import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTravel } from "../context/TravelContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { cartCount, wishlist, theme, setTheme } = useTravel();
  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar glass">
      <Link to="/" className="brand" onClick={closeMenu}>
        <span className="brand-mark">G</span>
        <span>GoTrip</span>
      </Link>
      <button className="menu-button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">Menu</button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/packages" onClick={closeMenu}>Packages</NavLink>
        <NavLink to="/wishlist" onClick={closeMenu}>Wishlist ({wishlist.length})</NavLink>
        <NavLink to="/cart" onClick={closeMenu}>Cart ({cartCount})</NavLink>
        <button className="theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>{theme === "light" ? "Dark" : "Light"}</button>
      </nav>
    </header>
  );
}
