import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  toINR,
  categoryFromSlug,
  categoryLabel,
} from "../utils/productHelpers";
function CategoryPage() {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState(null);
  const { addToCart } = useCart();
  const category = categoryFromSlug(slug);
  useEffect(() => {
    setLoading(true);
    axios
      .get(`https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`)
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [category]);
  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading {categoryLabel(category)}...</p>
      </div>
    );
  }
  return (
    <div className="product-list-page">
      <div className="page-header">
        <Link to="/" className="back-breadcrumb">
          ← All Products
        </Link>
        <h1>{categoryLabel(category)}</h1>
        <p className="page-subtitle">
          {products.length} product{products.length !== 1 ? "s" : ""} in this
          category
        </p>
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
              <span className="product-category">
                {product.category}
              </span>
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
export default CategoryPage;
