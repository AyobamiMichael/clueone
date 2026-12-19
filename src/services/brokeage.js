import React from "react";
import { Link } from "react-router-dom";
import autofinance from "../images/slide_3.jpg";
import personalloan from "../images/personalloan.jpg";
import mortgageloan from "../images/mortgageloan.jpg";
import smeloan from "../images/smeloan.jpg";
import lpo from "../images/lpo.jpg";
import proofoffund from "../images/proofoffund.jpg";
import startupfunding from "../images/startupfunding.jpg";
import equityrelease from "../images/equityrelease.jpg";
import debtconsolidation from "../images/debtconsolidation.jpg";
import customersbase from "../images/slide_5.jpg";
import "./brokeage.css";

const services = [
  { title: "Personal Loan", image: personalloan, description: "Explore financing to help meet personal and everyday financial needs, with a process and repayment structure to discuss with our team." },
  { title: "Auto Finance", image: autofinance, description: "Vehicle financing options that can help you own a car and plan payments around an agreed contribution and repayment arrangement." },
  { title: "Mortgage Loan", image: mortgageloan, description: "Explore home-financing options designed to help eligible individuals and business owners work towards owning a home." },
  { title: "SME Loans", image: smeloan, description: "Funding options for small and medium-sized businesses looking to support operations, manage working capital or pursue growth." },
  { title: "LPO Financing", image: lpo, description: "Financing options for businesses seeking to fulfil purchase orders and manage the cash-flow demands of delivering contracts." },
  { title: "Proof of Fund", image: proofoffund, description: "Speak with our team about proof-of-funds support, the applicable requirements and the purpose for which documentation is needed." },
  { title: "Business Funding", image: startupfunding, description: "Funding solutions to support business projects, working capital needs and plans for expansion." },
  { title: "Equity Release", image: equityrelease, description: "Explore financing arrangements that may allow property owners to access value tied up in an eligible property while retaining its use." },
  { title: "Debt Consolidation", image: debtconsolidation, description: "Discuss options for combining multiple loan obligations into a more manageable repayment structure, subject to assessment." },
  { title: "Customer Base Generation", image: customersbase, description: "Business support focused on customer acquisition and helping organisations reach the audiences they want to serve." },
];

export default function Brokeage() {
  return (
    <div className="services-page">
      <section className="inner-hero">
        <div className="content-width inner-hero-content">
          <p className="eyebrow"><span /> CLUEONE SERVICES</p>
          <h1>Find the support<br /><em>for your next move.</em></h1>
          <p>Explore financial solutions for personal needs, property plans and business ambitions.</p>
          <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span> Our Services</div>
        </div>
      </section>
      <section className="services-main content-width">
        <div className="services-intro"><div><p className="eyebrow dark-eyebrow">OUR SOLUTIONS</p><h2>Options to help you<br /><em>move with confidence.</em></h2></div><p>Tell us what you are looking to achieve. Our team can help you understand the services available and the next steps to explore.</p></div>
        <div className="services-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <div className="service-card-image"><img src={service.image} alt="" /><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="service-card-body"><h3>{service.title}</h3><p>{service.description}</p><Link to="/contact">Enquire about this service <span>↗</span></Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="services-cta"><div className="content-width services-cta-inner"><div><p className="eyebrow">NEED A LITTLE GUIDANCE?</p><h2>Let's find the right<br /><em>place to begin.</em></h2></div><Link to="/contact" className="button button-gold">Contact Clueone <span>↗</span></Link></div></section>
    </div>
  );
}
