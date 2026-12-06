
import Navbar from "../../Components/Navbar/Navbar";
import Category from "../../Components/Category/Category";
import About from "../../Components/About/About";
import Contact from "../../Components/Contact/Contact";

import "./Home.css";

import { RiEBike2Line, RiLeafFill } from "react-icons/ri";
import { MdOutlineSecurity } from "react-icons/md";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Login from "../../Pages/Login/Login";
import Signup from "../../Pages/Signup/Signup";

function Home() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("isLoggedIn") === "true"
  );

  const [authOpen, setAuthOpen] = useState(
    sessionStorage.getItem("isLoggedIn") !== "true"
  );

  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const handleOpenLogin = () => {
      setIsLoggedIn(false);
      setShowSignup(false);
      setAuthOpen(true);
    };

    window.addEventListener(
      "open-login-popup",
      handleOpenLogin
    );

    return () => {
      window.removeEventListener(
        "open-login-popup",
        handleOpenLogin
      );
    };
  }, []);

  const handleLogin = (role) => {
    if (role === "admin") {
      window.location.href = "https://foodbackend-893i.onrender.com/dashboard/";
      return;
    }

    sessionStorage.setItem("isLoggedIn", "true");

    setIsLoggedIn(true);
    setAuthOpen(false);

    window.dispatchEvent(new Event("auth-changed"));
  };

  const handleSignupSuccess = () => {
    setShowSignup(false);
    setAuthOpen(true);
  };

  const handleShopNow = (category) => {
    if (!isLoggedIn) {
      setAuthOpen(true);
      return;
    }

    navigate(`/menu/${encodeURIComponent(category)}`);
  };

  return (
    <div className="home">
      <section className="hero">
        <Navbar />

        <div className="hero-content">
          <span className="hero-line">
            MULTI CUISINE DINING WITH A PERFECT BLEND OF
            <br />
            TRADITION AND MODERN TASTE
          </span>

          <h1>
            Good Food,
            <br />
            Good Vibes
          </h1>

          <p>Delicious Food is Waiting for You</p>

          <div className="hero-features">
            <div className="feature">
              <span>
                <RiEBike2Line />
              </span>
              <p>Fast Delivery</p>
            </div>

            <div className="feature">
              <span>
                <RiLeafFill />
              </span>
              <p>Fresh Food</p>
            </div>

            <div className="feature">
              <span>
                <MdOutlineSecurity />
              </span>
              <p>Secure Payment</p>
            </div>
          </div>
        </div>
      </section>

      {authOpen &&
        (showSignup ? (
          <Signup
            onSwitch={() => setShowSignup(false)}
            onSignup={handleSignupSuccess}
          />
        ) : (
          <Login
            onSwitch={() => setShowSignup(true)}
            onLogin={handleLogin}
          />
        ))}

      <Category onShopNow={handleShopNow} />

      <About />

      <Contact />
    </div>
  );
}

export default Home;
