import { FaTruck, FaUndoAlt, FaLock, FaHeadset } from "react-icons/fa";

function WhyChoose() {
  return (
    <section className="why-section">
      <div className="container">

        <div className="why-heading">
          <span>WHY CHOOSE US</span>
          <h2>Luxury Shopping Experience</h2>
          <p>
            We deliver premium fashion with exceptional quality and service.
          </p>
        </div>

        <div className="row g-4 mt-4">

          <div className="col-lg-3 col-md-6">
            <div className="why-card">
              <FaTruck className="why-icon"/>
              <h4>Free Shipping</h4>
              <p>Free delivery on all orders over $100.</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="why-card">
              <FaUndoAlt className="why-icon"/>
              <h4>Easy Returns</h4>
              <p>30-day hassle-free return policy.</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="why-card">
              <FaLock className="why-icon"/>
              <h4>Secure Payment</h4>
              <p>100% safe and encrypted checkout.</p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="why-card">
              <FaHeadset className="why-icon"/>
              <h4>24/7 Support</h4>
              <p>Friendly customer support anytime.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChoose;