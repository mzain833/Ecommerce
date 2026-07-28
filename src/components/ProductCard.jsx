function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img 
        src={product.image} 
        alt={product.name}
      />

      <h3>{product.name}</h3>

      <span className="category">
        {product.category}
      </span>

      <div className="rating">
        {"⭐".repeat(product.rating)}
      </div>

      <p>${product.price}</p>

      <button>
        Add To Cart
      </button>

    </div>
  );
}

export default ProductCard;