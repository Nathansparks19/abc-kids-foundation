import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/logo-icon.png" alt="ABC Kids Foundation" className="footer-logo-icon" width="56" height="41" />
            <span className="footer-logo">ABC Kids Foundation</span>
            <p className="footer-tag">Advocates for Better Care</p>
            <p className="footer-desc">
              Every person we meet has a name, a story, and a right to be cared for.
              We work to make sure none of them are forgotten.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/programs">Our programs</Link></li>
              <li><Link to="/get-involved">Get involved</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Reach us</h3>
            <ul>
              <li><a href="mailto:hello@abckidsfoundation.org">hello@abckidsfoundation.org</a></li>
              <li><a href="tel:+2340000000000">+234 000 000 0000</a></li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Follow along</h3>
            <ul className="footer-social">
              <li><a href="#" aria-label="Instagram">Instagram</a></li>
              <li><a href="#" aria-label="Facebook">Facebook</a></li>
              <li><a href="#" aria-label="X (Twitter)">X / Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} ABC Kids Foundation. All rights reserved.</p>
          <p className="footer-note">Registered nonprofit · Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
