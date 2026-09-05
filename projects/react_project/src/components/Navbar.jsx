import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useContext } from "react";

import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        ShopReact
      </Link>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/cart">
          🛒 Cart ({cartCount})
        </Link>

        <button
          onClick={toggleTheme}
          className="theme-button"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;