import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toINR, categorySlug } from "../utils/productHelpers";
function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);
  const { addToCart } = useCart();
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);
  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };
  const categories = [...new Set(products.map((p) => p.category))];
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading products...</p>
      </div>
    );
  }
  return (
    <div className="product-list-page">
      <div className="page-header">
        <h1>Our Products</h1>
        <p className="page-subtitle">
          Discover amazing deals on top-quality products
        </p>
      </div>
      <div className="category-showcase">
        {categories.map((cat) => (
          <Link
            key={cat}
            to={`/category/${categorySlug(cat)}`}
            className="category-card"
          >
            <span className="category-card-icon">
              {cat === "electronics"
                ? "💻"
                : cat === "jewelery"
                ? "💎"
                : cat === "men's clothing"
                ? "👔"
                : "👗"}
            </span>
            <span className="category-card-label">
              {cat.replace(/\b\w/g, (c) => c.toUpperCase())}
            </span>
            <span className="category-card-count">
              {products.filter((p) => p.category === cat).length} items →
            </span>
          </Link>
        ))}
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <Link to={`/product/${product.id}`} className="product-image-link">
              <div className="product-image-wrapper">
                <img
                  src={product.image}
                  alt={product.title}
                />
              </div>
            </Link>
            <div className="product-info">
              <Link
                to={`/category/${categorySlug(product.category)}`}
                className="product-category"
              >
                {product.category}
              </Link>
              <Link
                to={`/product/${product.id}`}
                className="product-title-link"
              >
                <h3 className="product-title">{product.title}</h3>
              </Link>
              <div className="product-rating">
                <span className="stars">
                  {"★".repeat(Math.round(product.rating?.rate || 0))}
                  {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
                </span>
                <span className="rating-count">
                  ({product.rating?.count || 0})
                </span>
              </div>
              <div className="product-bottom">
                <span className="product-price">{toINR(product.price)}</span>
                <button
                  className={`add-to-cart-btn ${addedId === product.id ? "added" : ""}`}
                  onClick={() => handleAddToCart(product)}
                >
                  {addedId === product.id ? "✓ Added" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default ProductList;
