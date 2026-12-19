import React from "react";
import { Link } from "react-router-dom";

export default function Group() {
  return (
    <div className="group-page">
      <section className="inner-hero group-hero">
        <div className="content-width inner-hero-content">
          <p className="eyebrow"><span /> THE CLUEONE GROUP</p>
          <h1>One group.<br /><em>Distinct expertise.</em></h1>
          <p>Clueone is the parent company, bringing together focused capabilities to support financial progress and responsible growth across Africa.</p>
          <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span> Our Group</div>
        </div>
      </section>
      <section className="group-intro content-width">
        <p className="eyebrow dark-eyebrow">OUR STRUCTURE</p>
        <div className="group-intro-grid"><h2>A parent company with<br /><em>focused capabilities.</em></h2><p>Clueone provides the group identity and strategic direction. Its subsidiary, Cluerisk, brings a dedicated risk-focused perspective to the group. Each brand has a distinct role under one shared commitment to clarity, accountability and long-term value.</p></div>
        <div className="group-structure">
          <div className="group-parent"><span className="structure-label">PARENT COMPANY</span><div className="structure-name">CLUEONE<span>.</span></div><p>Financial solutions for Africa</p></div>
          <div className="structure-connector"><span /></div>
          <div className="group-subsidiary"><span className="structure-label">SUBSIDIARY COMPANY</span><div className="structure-name">CLUERISK<span>.</span></div><p>A risk-focused company within the Clueone Group</p><span className="subsidiary-note">A CLUEONE GROUP COMPANY</span></div>
        </div>
      </section>
      <section className="group-principles"><div className="content-width group-principles-inner"><div><p className="eyebrow">A SHARED DIRECTION</p><h2>Local understanding.<br /><em>A wider African outlook.</em></h2></div><p>We are building a group shaped by the realities and opportunities of African markets, with Nigeria as an important home base. Our focus is to make complex financial needs easier to navigate through clear communication and considered solutions.</p></div></section>
      <section className="group-cta"><div className="content-width services-cta-inner"><div><p className="eyebrow">CONNECT WITH CLUEONE</p><h2>Let's discuss your<br /><em>next opportunity.</em></h2></div><Link to="/contact" className="button button-gold">Contact our team <span>↗</span></Link></div></section>
    </div>
  );
}
