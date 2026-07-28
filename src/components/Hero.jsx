import hero from "../assets/images/hero.png";

function Hero() {
  return (
    <section className="hero-section">
      <div className="container ">
        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-lg-6 hero-left">

            <span className="hero-tag">
              ✨ NEW COLLECTION 2026
            </span>

            <h1 className="hero-title mt-4">
              Elevate Your
              <br />
              Style With
              <span> GlazeWear</span>
            </h1>

            <p className="hero-text mt-4">
              Discover premium fashion designed for confidence,
              comfort and everyday elegance.
            </p>

            <div className="mt-4 d-flex gap-3">

              <button className="shop-btn">
                Shop Now
              </button>

              <button className="explore-btn">
                Explore Collection
              </button>

            </div>

          </div>

          {/* Right Side */}

          <div className="col-sm-6 col-md-4 col-lg-6 text-center">

            <img
              src={hero}
              alt="Hero"
              className="img-fluid hero-img"
            />

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;