import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import WhyChoose from "../components/WhyChoose";
import Footer from "../components/Footer";

import products from "../data/products";


function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      

<Categories />


<section className="products-section">

  <h2>
    New Arrivals
  </h2>


  <div className="products-grid">

    {
      products.map((product)=>(
        <ProductCard
          key={product.id}
          product={product}
           className="col-lg-4 col-md-6 col-sm-6 col-12"
        />
      ))
    }

  </div>

</section>

      <WhyChoose />

      <Footer />

    </>
  );
}

export default Home;