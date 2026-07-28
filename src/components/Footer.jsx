import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPinterestP,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <>
      {/* Newsletter */}

      <section className="newsletter">
        <div className="container">

          <h2>Stay In Style</h2>

          <p>
            Subscribe to receive exclusive offers, latest collections and fashion updates.
          </p>

          <div className="newsletter-box">

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>
              Subscribe
            </button>

          </div>

        </div>
      </section>

      {/* Footer */}

      <footer className="footer">

        <div className="container">

          <div className="row gy-5">

            {/* Logo */}

            <div className="col-lg-4 col-md-6">

              <img
                src="/logo.png"
                alt="logo"
                className="footer-logo"
              />

              <p className="footer-text">
                Discover premium fashion crafted with elegance,
                quality and timeless style.
              </p>

            </div>

            {/* Links */}

            <div className="col-lg-2 col-md-6">

              <h4>Quick Links</h4>

              <ul>

                <li>Home</li>

                <li>Shop</li>

                <li>Men</li>

                <li>Women</li>

                <li>Contact</li>

              </ul>

            </div>

            {/* Customer */}

            <div className="col-lg-3 col-md-6">

              <h4>Customer Care</h4>

              <ul>

                <li>Shipping</li>

                <li>Returns</li>

                <li>Privacy Policy</li>

                <li>FAQs</li>

                <li>Terms & Conditions</li>

              </ul>

            </div>

            {/* Contact */}

            <div className="col-lg-3 col-md-6">

              <h4>Contact</h4>

              <p><FaMapMarkerAlt /> New York, USA</p>

              <p><FaPhoneAlt /> +1 234 567 890</p>

              <p><FaEnvelope /> support@glazewear.com</p>

              <div className="social-icons">

                <span><FaFacebookF /></span>

                <span><FaInstagram /></span>

                <span><FaTwitter /></span>

                <span><FaPinterestP /></span>

              </div>

            </div>

          </div>

          <hr />

          <div className="copyright">

            © 2026 GlazeWear. All Rights Reserved.

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;