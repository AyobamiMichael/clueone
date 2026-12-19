import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-group-note"><span className="footer-group-kicker">THE CLUEONE GROUP</span><p>Clueone is the parent company of Cluerisk.</p><Link to="/group">Explore our group structure <span>↗</span></Link></div>
      <div className="content-width footer-main">
        <div className="footer-brand-block"><Link to="/" className="brand footer-brand"><span className="brand-mark">C<span>.</span></span><span className="brand-name">CLUEONE<small>FINANCIAL SOLUTIONS</small></span></Link><p>Financial solutions shaped around the ambitions and opportunities of Africa.</p></div>
        <div className="footer-column"><h3>Explore</h3><Link to="/">Home</Link><Link to="/services">Solutions</Link><Link to="/group">Our Group</Link><Link to="/contact">Contact Us</Link></div>
        <div className="footer-column"><h3>Get in touch</h3><a href="tel:07065513313">07065513313</a><a href="mailto:cluerisksolution@gmail.com">cluerisksolution@gmail.com</a><Link to="/contact" className="footer-contact-link">Send an enquiry <span>↗</span></Link></div>
      </div>
      <div className="footer-bottom"><div className="content-width"><span>© {new Date().getFullYear()} Clueone. All rights reserved.</span><span>Clueone is the parent company of Cluerisk.</span></div></div>
    </footer>
  );
}
