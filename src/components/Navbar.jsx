import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
const CATEGORIES = [
  { label: "Electronics", slug: "electronics" },
  { label: "Jewelery", slug: "jewelery" },
  { label: "Men's Clothing", slug: "mens-clothing" },
  { label: "Women's Clothing", slug: "womens-clothing" },
];
function Navbar() {
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🛍️</span>
          <span className="brand-text">YashStore</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">
            All Products
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="nav-link category-nav-link"
            >
              {cat.label}
            </Link>
          ))}
          <Link to="/cart" className="nav-link cart-link">
            <span className="cart-icon">🛒</span>
            Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          {user ? (
            <div className="user-menu">
              <span className="user-greeting">Hi, {user.name.split(" ")[0]}</span>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="nav-link auth-link">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
