import "./Contact.css";

import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiUser,
  FiMessageSquare,
  FiSend,
} from "react-icons/fi";

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting FoodieHub!");
    e.target.reset();
  };

  return (
    <section className="contact-page" id="contact">

      <div className="contact-banner">
        <div className="contact-banner-content">
          <h1>CONTACT US</h1>
          <p>HOME PAGE <span>›</span> CONTACT US</p>
        </div>
      </div>

      <div className="contact-info-cards">

        <div className="contact-info-card">
          <FiMapPin />
          <h3>ADDRESS</h3>
          <p>Coimbatore, Tamil Nadu, India</p>
        </div>

        <div className="contact-info-card contact-green">
          <FiPhone />
          <h3>PHONE NUMBER</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-info-card">
          <FiMail />
          <h3>MAIL ADDRESS</h3>
          <p>foodiehub@example.com</p>
        </div>

      </div>

      <div className="contact-main">

        <div className="contact-map-section">
          <h2>GET IN TOUCH</h2>

          <p>
            We'd love to hear from you. Feel free to
            reach out to us for any questions.
          </p>

          <div className="contact-map">
            <iframe
              title="FoodieHub Location"
              src="https://maps.google.com/maps?q=Coimbatore%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
            ></iframe>
          </div>
        </div>

        <div className="contact-form-section">
          <h2>FILL UP THE FORM</h2>

          <p>
            Your email address will not be published.
            Required fields are marked *
          </p>

          <form onSubmit={handleSubmit}>

            <div className="contact-input">
              <FiUser />
              <input
                type="text"
                placeholder="Your Name *"
                required
              />
            </div>

            <div className="contact-input">
              <FiMail />
              <input
                type="email"
                placeholder="Email Address *"
                required
              />
            </div>

            <div className="contact-input">
              <FiMessageSquare />
              <input
                type="text"
                placeholder="Subject"
              />
            </div>

            <textarea
              placeholder="Enter Your Message Here"
              rows="5"
              required
            ></textarea>

            <button type="submit">
              <FiSend /> GET IN TOUCH
            </button>

          </form>
        </div>

      </div>

      <div className="contact-delivery-banner">

        <div className="delivery-banner-text">
          <span>CRISPY, EVERY BITE TASTE</span>

          <h2>
            30 MINUTES FAST
            <br />
            <span>DELIVERY</span> CHALLENGE
          </h2>
        </div>

        <div className="delivery-banner-image">
          <img
            src="/delivery.png"
            alt="Food delivery rider"
          />
        </div>

      </div>

    </section>
  );
}

export default Contact;