import "./About.css";

import {
  FiZap,
  FiShield,
  FiHeadphones,
} from "react-icons/fi";

import { RiLeafLine } from "react-icons/ri";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-banner">
        <div className="about-banner-content">
          <h2>
            Healthy Choices
            <br />
            Delivered
          </h2>

          <p>
            Fresh, nutritious and delicious
            <br />
            meals for a better you.
          </p>

          <button
            onClick={() =>
              document.getElementById("categories")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Order Healthy <span>→</span>
          </button>
        </div>

        <div className="about-banner-image">
          <img
            src="/about-food.png"
            alt="Healthy food and fresh juice"
          />
        </div>
      </div>

      <div className="about-features">
        <div className="about-feature">
          <div className="about-feature-icon">
            <FiZap />
          </div>

          <div>
            <h4>Fast Delivery</h4>
            <p>Get your food in 30 minutes or less.</p>
          </div>
        </div>

        <div className="about-feature">
          <div className="about-feature-icon">
            <FiShield />
          </div>

          <div>
            <h4>Secure Payment</h4>
            <p>100% secure transactions.</p>
          </div>
        </div>

        <div className="about-feature">
          <div className="about-feature-icon">
            <FiHeadphones />
          </div>

          <div>
            <h4>24/7 Support</h4>
            <p>We're here to help anytime.</p>
          </div>
        </div>

        <div className="about-feature">
          <div className="about-feature-icon">
            <RiLeafLine />
          </div>

          <div>
            <h4>Fresh Ingredients</h4>
            <p>Quality meals from trusted restaurants.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;