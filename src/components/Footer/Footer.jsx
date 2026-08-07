import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* CTA Banner */}
        <div className="footer-cta">
          <img
  src="/assets/images/Footer/cta-decor-top-left.svg"
  alt=""
  className="footer-cta-decor footer-cta-decor-tl"
/>
<img
  src="/assets/images/Footer/cta-decor-bottom-right.svg"
  alt=""
  className="footer-cta-decor footer-cta-decor-br"
/>

          <div className="footer-cta-content">
            <div className="footer-cta-left">
              <span className="footer-cta-tag">Your best work. Our Edting.</span>
              <h2>Read to save time and scale your business?</h2>
              <p>Join thousands of businesses that trust Path for high-quality image editing, every time.</p>
            </div>

            <div className="footer-cta-divider"></div>

            <div className="footer-cta-right">
              <h3>Let's get started</h3>
              <p>Upload your images and receive your first edit within 6 hour..</p>
              <Link to="/register" className="btn btn-white">
                Get Started Free <span className="footer-cta-arrow">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Main */}
        <div className="footer-main">
          <div className="footer-col footer-brand">
            <div className="footer-logo">
              <img src="/assets/icons/logo.png" alt="Photo Retoucher" />
              <div className="logo-text-block">
                <span className="logo-text-blue">PHOTO</span>
                <span className="logo-text-dark">RETOUCHER</span>
              </div>
            </div>
            <p>Your virtual photo editing and design studio. Fast, reliable, and built for your success.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><img src="/assets/images/Footer/facebook.svg" alt="facebook" /></a>
              <a href="#" aria-label="Instagram"><img src="/assets/images/Footer/instagram.svg" alt="instagram" /></a>
              <a href="#" aria-label="Pinterest"><img src="/assets/images/Footer/pinterest.svg" alt="pinterest" /></a>
              <a href="#" aria-label="LinkedIn"><img src="/assets/images/Footer/linkedin.svg" alt="linkedin" /></a>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link to="/services/clipping-path">Clipping Path</Link></li>
              <li><Link to="/services/image-masking">Images Masking</Link></li>
              <li><Link to="/services/photo-retouching">Photo Retouching</Link></li>
              <li><Link to="/services/ghost-mannequin">Ghost Mannequin</Link></li>
              <li><Link to="/services/color-correction">Color Correction</Link></li>
              <li><Link to="/services/drop-shadow">Drop Shadow</Link></li>
              <li><Link to="/services/image-editing">Image editing</Link></li>
              <li>
                <Link to="/services" className="footer-link-highlight">
                  View all services <span className="footer-link-arrow"></span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/credits">Credits</Link></li>
              <li><Link to="/help-center">Help Center</Link></li>
              <li><Link to="/affiliate">Affiliate Program</Link></li>
            </ul>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-col footer-contact-col">
            <h4>Services</h4>
            <ul className="footer-contact">
              <li>
                <span className="footer-contact-icon">✉</span> hello@pathedits.com
              </li>
              <li>
                <span className="footer-contact-icon">☎</span> US toll-free: (855) 737-0370
              </li>
              <li>
                <span className="footer-contact-icon">☎</span> UK toll-free: +44 8081 960370
              </li>
              <li>
                <span className="footer-contact-icon">✉ </span> heeeeeello@gamil.com
              </li>
            </ul>
           <div className="footer-security">
  <span className="footer-security-icon">
    <svg width="32" height="32" viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 8.33325L10 13.6666V21.6666C10 29.0666 15.12 35.9866 22 37.6666C28.88 35.9866 34 29.0666 34 21.6666V13.6666L22 8.33325ZM22 22.9866H31.3333C30.6267 28.4799 26.96 33.3733 22 34.9066V22.9999H12.6667V15.3999L22 11.2533V22.9866Z" fill="#0041FF"/>
    </svg>
  </span>
  <div>
    <strong>100% Security Guaranteed</strong>
    <p>Your images are safe with us.</p>
  </div>
</div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>Path is a brand of Outsource Experts Ltd. © {new Date().getFullYear()} All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacypolicy">Privacy policy</Link>
            <span className="footer-bottom-divider"></span>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <span className="footer-bottom-divider"></span>
            <Link to="/help-support">Help &amp; Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;