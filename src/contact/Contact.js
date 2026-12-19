import React from "react";
import { Link } from "react-router-dom";
import "./contact.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <section className="inner-hero contact-hero"><div className="content-width inner-hero-content">
        <p className="eyebrow"><span /> GET IN TOUCH</p><h1>Let's make the<br /><em>next step clearer.</em></h1>
        <p>Tell us a little about what you need. Our team would be glad to hear from you.</p>
        <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span> Contact</div>
      </div></section>
      <section className="contact-main content-width">
        <div className="contact-aside"><p className="eyebrow dark-eyebrow">WE'RE HERE TO HELP</p><h2>Start a<br /><em>conversation.</em></h2><p className="contact-aside-copy">Whether you have a question about a service or want to discuss your plans, send us a message and we will be in touch.</p>
          <div className="contact-detail"><span className="contact-detail-icon">↗</span><div><small>CALL OUR TEAM</small><a href="tel:07065513313">07065513313</a></div></div>
          <div className="contact-detail"><span className="contact-detail-icon">@</span><div><small>EMAIL US</small><a href="mailto:cluerisksolution@gmail.com">cluerisksolution@gmail.com</a></div></div>
          <div className="contact-note">Clueone Financial Solutions <span>·</span> Here for your next step</div>
        </div>
        <div className="contact-form-wrap"><div className="form-heading"><h3>Send us a message</h3><p>Complete the form below and we'll get back to you.</p></div>
          <form className="contact-form" target="_blank" action="https://formsubmit.co/doloril231@zfobo.com" method="POST">
            <input type="hidden" name="_subject" value="New enquiry from Clueone website" />
            <input type="hidden" name="_captcha" value="true" />
            <div className="form-field"><label htmlFor="contact-name">Full name</label><input id="contact-name" type="text" name="name" placeholder="Your full name" required /></div>
            <div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" name="email" placeholder="you@example.com" required /></div>
            <div className="form-field"><label htmlFor="contact-phone">Phone number <span>(optional)</span></label><input id="contact-phone" type="tel" name="phone" placeholder="Your phone number" /></div>
            <div className="form-field"><label htmlFor="contact-service">What can we help with? <span>(optional)</span></label><select id="contact-service" name="service" defaultValue=""><option value="" disabled>Select a service</option><option>Personal Loan</option><option>Auto Finance</option><option>Mortgage Loan</option><option>SME Loans</option><option>LPO Financing</option><option>Proof of Fund</option><option>Business Funding</option><option>Equity Release</option><option>Debt Consolidation</option><option>Customer Base Generation</option><option>General enquiry</option></select></div>
            <div className="form-field form-field-full"><label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" rows="5" placeholder="Tell us a little about what you need..." required /></div>
            <button type="submit" className="button button-gold">Send message <span>↗</span></button>
            <p className="form-privacy">By submitting this form, you agree that Clueone may use your details to respond to your enquiry.</p>
          </form>
        </div>
      </section>
    </div>
  );
}
