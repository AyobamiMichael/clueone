import React, { useState } from "react";
import { HashRouter, NavLink, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Home";
import Brokeage from "./services/brokeage";
import Contact from "./contact/Contact";
import Group from "./Group";
import Footer from "./footer/footer";

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  React.useEffect(() => setMenuOpen(false), [location.pathname]);

  return (
    <div className="site-shell">
      <div className="utility-bar"><div className="utility-inner"><span>FINANCIAL SOLUTIONS FOR AFRICA</span><span>Headquartered in Nigeria <i aria-hidden="true">·</i> Built for opportunity</span></div></div>
      <header className="site-header">
        <div className="nav-inner">
          <NavLink to="/" className="brand" aria-label="Clueone home">
            <span className="brand-mark" aria-hidden="true">C<span>.</span></span>
            <span className="brand-name">CLUEONE<small>FINANCIAL SOLUTIONS</small></span>
          </NavLink>
          <button className={`menu-toggle${menuOpen ? " is-active" : ""}`} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/services">Solutions</NavLink>
            <NavLink to="/group">Our Group</NavLink>
            <NavLink to="/contact" className="nav-cta">Speak to an adviser <span aria-hidden="true">↗</span></NavLink>
          </nav>
        </div>
      </header>
      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Brokeage />} />
          <Route path="/group" element={<Group />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function Main() {
  return <HashRouter><SiteLayout /></HashRouter>;
}
