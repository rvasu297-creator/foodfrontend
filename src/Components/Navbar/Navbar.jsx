import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../../Context/CartContext";

import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
} from "react-icons/fi";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    setCartOpen,
    cart,
    favourites,
  } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const favouriteCount = favourites.length;

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    sessionStorage.removeItem("isLoggedIn");

    window.dispatchEvent(new Event("auth-changed"));

    navigate("/");

    setTimeout(() => {
      window.dispatchEvent(new Event("open-login-popup"));
    }, 100);
  };

  const goToSection = (section) => {
    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 150);
    } else {
      document.getElementById(section)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="navbar">
      <div
        className="nav-logo"
        onClick={() => navigate("/")}
      >
        <span className="logo-icon">🍴</span>
        <span>FoodieHub</span>
      </div>

      <ul className="nav-links">
        <li>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#categories"
            onClick={(e) => {
              e.preventDefault();
              goToSection("categories");
            }}
          >
            Categories
          </a>
        </li>

        <li>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              goToSection("about");
            }}
          >
            About
          </a>
        </li>

        <li>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              goToSection("contact");
            }}
          >
            Contact
          </a>
        </li>

        <li>
          <a
           href="/my-orders"
          onClick={(e) => {
          e.preventDefault();
          navigate("/my-orders");
           }}
          >
          My Orders
        </a>
       </li>
      </ul>

      <div className="nav-icons">
        <button
          aria-label="Search"
          onClick={() => navigate("/search")}
        >
          <FiSearch />
        </button>

        <button
          aria-label="Favourites"
          onClick={() => navigate("/favourites")}
        >
          <FiHeart />

          {favouriteCount > 0 && (
            <span className="nav-count">
              {favouriteCount}
            </span>
          )}
        </button>

        <button
          className="cart-icon"
          aria-label="Cart"
          onClick={() => setCartOpen(true)}
        >
          <FiShoppingCart />

          {cartCount > 0 && (
            <span className="nav-count">
              {cartCount}
            </span>
          )}
        </button>

        {localStorage.getItem("accessToken") && (
          <button
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;