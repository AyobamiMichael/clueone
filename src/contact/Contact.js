import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./contact.css";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "", // Honeypot field for basic spam filtering
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));

    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch(
        "/.netlify/functions/send-contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your message. Please try again."
        );
      }

      setStatus("success");
      setStatusMessage(
        "Thank you for contacting Clueone. Your message has been sent successfully. Our team will get back to you."
      );
      setForm(initialForm);
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error.message ||
          "Something went wrong. Please try again or email us directly."
      );
    }
  };

  return (
    <div className="contact-page">
      <section className="inner-hero contact-hero">
        <div className="content-width inner-hero-content">
          <p className="eyebrow">
            <span /> GET IN TOUCH
          </p>
          <h1>
            Let's make the
            <br />
            <em>next step clearer.</em>
          </h1>
          <p>
            Tell us a little about what you need. Our team would be glad to
            hear from you.
          </p>
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span> Contact
          </div>
        </div>
      </section>

      <section className="contact-main content-width">
        <div className="contact-aside">
          <p className="eyebrow dark-eyebrow">WE'RE HERE TO HELP</p>
          <h2>
            Start a
            <br />
            <em>conversation.</em>
          </h2>
          <p className="contact-aside-copy">
            Whether you have a question about a service or want to discuss
            your plans, send us a message and we will be in touch.
          </p>

          <div className="contact-detail">
            <span className="contact-detail-icon">↗</span>
            <div>
              <small>CALL OUR TEAM</small>
              <a href="tel:07065513313">07065513313</a>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-detail-icon">@</span>
            <div>
              <small>EMAIL US</small>
              <a href="mailto:cluerisksolution@gmail.com">
                cluerisksolution@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-note">
            Clueone Financial Solutions <span>·</span> Here for your next step
          </div>
        </div>

        <div className="contact-form-wrap">
          <div className="form-heading">
            <h3>Send us a message</h3>
            <p>Complete the form below and we'll get back to you.</p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div
              className="form-field"
              style={{
                position: "absolute",
                left: "-10000px",
                width: "1px",
                height: "1px",
                overflow: "hidden",
              }}
              aria-hidden="true"
            >
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-name">Full name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                maxLength="100"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                maxLength="254"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-phone">
                Phone number <span>(optional)</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your phone number"
                maxLength="30"
                autoComplete="tel"
              />
            </div>

            <div className="form-field">
              <label htmlFor="contact-service">
                What can we help with? <span>(optional)</span>
              </label>
              <select
                id="contact-service"
                name="service"
                value={form.service}
                onChange={handleChange}
              >
                <option value="">Select a service</option>
                <option>Personal Loan</option>
                <option>Auto Finance</option>
                <option>Mortgage Loan</option>
                <option>SME Loans</option>
                <option>LPO Financing</option>
                <option>Proof of Fund</option>
                <option>Business Funding</option>
                <option>Equity Release</option>
                <option>Debt Consolidation</option>
                <option>Customer Base Generation</option>
                <option>General enquiry</option>
              </select>
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us a little about what you need..."
                maxLength="5000"
                required
              />
            </div>

            <button
              type="submit"
              className="button button-gold"
              disabled={status === "loading"}
            >
              {status === "loading" ? "Sending..." : "Send message"}
              <span>↗</span>
            </button>

            {statusMessage && (
              <p
                className={`form-status form-status-${status}`}
                role="status"
                aria-live="polite"
              >
                {statusMessage}
              </p>
            )}

            <p className="form-privacy">
              By submitting this form, you agree that Clueone may use your
              details to respond to your enquiry.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
