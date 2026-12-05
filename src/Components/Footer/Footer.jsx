
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UtensilsCrossed, ArrowRight } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import "./Footer.css";

const QUICK_LINKS = ["Home", "Categories", "About", "Contact", "MyOrders"];

const CATEGORY_LINKS = [
  "Biriyani",
  "Pizza",
  "Burger",
  "Starters",
  "Desserts",
  "Drinks",
];

const SOCIALS = [
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaXTwitter, label: "X (Twitter)" },
  { icon: FaYoutube, label: "YouTube" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail("");
  };

  const handleQuickLink = (e, link) => {
    if (link === "MyOrders") {
      e.preventDefault();
      navigate("/myorder");
    } else {
      e.preventDefault();
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(link.toLowerCase())
          ?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a
            href="/"
            className="footer-logo"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            <span className="footer-logo-icon">
              <UtensilsCrossed size={20} />
            </span>
            FoodieHub
          </a>

          <p>Good Food. Good Mood.</p>

          <div className="footer-socials">
            {SOCIALS.map(({ icon: Icon, label }) => (
              <a href="#" key={label} aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>

          <ul>
            {QUICK_LINKS.map((l) => (
              <li key={l}>
                <a
                  href={l === "MyOrders" ? "/myorder" : `#${l.toLowerCase()}`}
                  onClick={(e) => handleQuickLink(e, l)}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>

          <ul>
            {CATEGORY_LINKS.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`}>{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-news">
          <h4>Subscribe to our newsletter</h4>
          <p>
            Get the latest updates, new restaurants and exclusive offers.
          </p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="Your email address"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button type="submit" aria-label="Subscribe">
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FoodieHub. All rights reserved.</p>

        <div>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

