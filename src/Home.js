import React from "react";
import { Link } from "react-router-dom";
import heroImage from "./images/slide_1.jpg";
import personalLoan from "./images/personalloan.jpg";
import businessLoan from "./images/smeloan.jpg";
import mortgage from "./images/mortgageloan.jpg";
import autoFinance from "./images/slide_3.jpg";

const featuredServices = [
  { number: "01", title: "Personal Loans", text: "Flexible financing designed to help you meet personal and everyday financial needs.", image: personalLoan },
  { number: "02", title: "SME & Business Funding", text: "Funding options to support business operations, projects and growth ambitions.", image: businessLoan },
  { number: "03", title: "Mortgage Finance", text: "Explore financing options that can help make your home ownership plans possible.", image: mortgage },
  { number: "04", title: "Auto Finance", text: "Vehicle financing options with payment structures you can discuss with our team.", image: autoFinance },
];

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero-section" style={{ "--hero-image": `url(${heroImage})` }}>
        <div className="hero-overlay" />
        <div className="hero-content content-width">
          <p className="eyebrow"><span /> FINANCIAL SOLUTIONS FOR AFRICA</p>
          <h1>Move forward with<br /><em>financial clarity.</em></h1>
          <p className="hero-copy">Financial solutions shaped around the ambitions of individuals, entrepreneurs and businesses across Nigeria and Africa.</p>
          <div className="hero-actions">
            <Link to="/services" className="button button-gold">Explore our services <span>↗</span></Link>
            <Link to="/contact" className="text-link light-link">Speak with our team <span>→</span></Link>
          </div>
          <div className="hero-footnote"><span className="hero-line" /> Rooted in Nigeria. Focused on African opportunity.</div>
        </div>
        <div className="hero-index">01 <span>/</span> 04</div>
      </section>

      <section className="intro-section content-width">
        <div className="intro-kicker">THE CLUEONE APPROACH</div>
        <div className="intro-copy">
          <h2>Good financial decisions<br />start with <em>the right conversation.</em></h2>
          <p>From personal milestones to business expansion, we bring a considered, people-first approach to financial solutions in African markets. We take time to understand your goals and help you explore the options available.</p>
          <Link to="/contact" className="text-link">Let's start a conversation <span>→</span></Link>
        </div>
        <div className="intro-stat"><span className="stat-symbol">C<span>.</span></span><p>Clarity in every<br />financial step.</p></div>
      </section>

      <section className="services-preview">
        <div className="content-width">
          <div className="section-heading">
            <div><p className="eyebrow dark-eyebrow">HOW WE CAN HELP</p><h2>Solutions for the<br /><em>things that matter.</em></h2></div>
            <div className="section-heading-side"><p>Explore solutions for personal finance, property plans and business growth through Clueone.</p><Link to="/services" className="text-link">View all services <span>→</span></Link></div>
          </div>
          <div className="featured-grid">
            {featuredServices.map((service) => (
              <article className="featured-card" key={service.number}>
                <div className="featured-image"><img src={service.image} alt="" /><span>{service.number}</span></div>
                <div className="featured-card-copy"><h3>{service.title}</h3><p>{service.text}</p><Link to="/services" aria-label={`Learn more about ${service.title}`}>Learn more <span>↗</span></Link></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section content-width">
        <div className="process-heading"><p className="eyebrow dark-eyebrow">A CLEARER WAY FORWARD</p><h2>Simple steps.<br /><em>Personal attention.</em></h2></div>
        <div className="process-list">
          <div className="process-item"><span>01</span><div><h3>Tell us what you need</h3><p>Share your goals and the kind of support you are looking for.</p></div></div>
          <div className="process-item"><span>02</span><div><h3>Explore your options</h3><p>We will discuss the available solutions and the next steps.</p></div></div>
          <div className="process-item"><span>03</span><div><h3>Move ahead with clarity</h3><p>Make an informed decision with a clearer view of your options.</p></div></div>
        </div>
      </section>

      <section className="group-teaser" id="group">
        <div className="content-width group-teaser-inner">
          <div className="group-teaser-copy"><p className="eyebrow dark-eyebrow">THE CLUEONE GROUP</p><h2>One parent company.<br /><em>Specialist capabilities.</em></h2><p>Clueone is the parent company. Cluerisk operates as a subsidiary, bringing a dedicated risk-focused perspective to the group.</p><Link to="/group" className="text-link">Discover the Clueone Group <span>→</span></Link></div>
          <div className="group-teaser-card"><span className="group-card-label">PARENT COMPANY</span><strong>CLUEONE<span>.</span></strong><div className="group-card-rule" /><span className="group-card-label">SUBSIDIARY</span><strong className="subsidiary-wordmark">CLUERISK<span>.</span></strong><small>A CLUEONE GROUP COMPANY</small></div>
        </div>
      </section>

      <section className="home-cta">
        <div className="content-width cta-inner"><div><p className="eyebrow">YOUR NEXT STEP STARTS HERE</p><h2>Let's talk about<br /><em>what's possible.</em></h2></div><Link to="/contact" className="button button-gold">Get in touch <span>↗</span></Link></div>
      </section>
    </div>
  );
}
