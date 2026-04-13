import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { toINR, categorySlug } from "../utils/productHelpers";
function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);
  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading product details...</p>
      </div>
    );
  }
  if (!product) {
    return (
      <div className="error-container">
        <h2>Product not found</h2>
        <Link to="/" className="back-link">← Back to Products</Link>
      </div>
    );
  }
  return (
    <div className="product-detail-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>
      <div className="product-detail-card">
        <div className="product-detail-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="product-detail-info">
          <Link
            to={`/category/${categorySlug(product.category)}`}
            className="product-category-badge"
          >
            {product.category}
          </Link>
          <h1 className="detail-title">{product.title}</h1>
          <div className="detail-rating">
            <span className="stars">
              {"★".repeat(Math.round(product.rating?.rate || 0))}
              {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
            </span>
            <span className="rating-text">
              {product.rating?.rate} ({product.rating?.count} reviews)
            </span>
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-price-section">
            <span className="detail-price">{toINR(product.price)}</span>
            <div className="detail-actions">
              <button
                className={`add-to-cart-btn large ${added ? "added" : ""}`}
                onClick={handleAddToCart}
              >
                {added ? "✓ Added to Cart" : "🛒 Add to Cart"}
              </button>
              <Link to="/cart" className="go-to-cart-btn">
                View Cart →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;
