import "./ProductCard.css";
import { useState, useContext, useEffect } from "react";
import { CartContext } from "../../Context/CartContext";
import { useNavigate } from "react-router";
import { Star } from "lucide-react";
import { Heart } from "lucide-react";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  console.log("ProductCard rendered:", product.name);
  

  const [favorite, setFavorite] = useState(
  product.isInWishlist || false
);

  const oldPrice = product.discountPercentage
    ? product.price / (1 - product.discountPercentage / 100)
    : null;
    const handleWishlist = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first!");
    navigate("/login");
    return;
  }

  try {
    const response = await fetch(
      `https://knowledgeshop.runasp.net/api/Wishlist/toggle/${product.id}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Accept-Language": "en",
        },
      }
    );

    const data = await response.json();

    console.log("Wishlist Response:", data);

    if (!response.ok) {
      throw new Error(data.message || "Wishlist request failed");
    }

    const newStatus =
      data.response?.isInWishlist ??
      data.isInWishlist ??
      !favorite;

    setFavorite(newStatus);

  } catch (error) {
    console.log("Wishlist Error:", error);
  }
};

  return (
    <div className="product-card">
      <div className="product-image">
        <span className="badge">BESTSELLER</span>

       <button
  type="button"
  className="favorite-btn"
  onClick={handleWishlist}
>
  <Heart
    size={22}
    color={favorite ? "#f15b45" : "#777777"}
    fill={favorite ? "#f15b45" : "none"}
  />
</button>

        <img
  src={product.image}
  alt={product.name}
  onClick={() => navigate(`/product/${product.id}`)}
  style={{ cursor: "pointer" }}
/>
      </div>

      <div className="product-details">
        <div className="product-info">
          <span className="category">{product.category}</span>
         <span className="rating">
  <Star size={16} fill="#f5b301" color="#f5b301" />
  {product.rating}
</span>
        </div>

        <h3
  onClick={() => navigate(`/product/${product.id}`)}
  style={{ cursor: "pointer" }}
>
  {product.name}
</h3>

        <div className="price">
          {oldPrice && <del>${oldPrice.toFixed(2)}</del>}
          <strong>${product.price}</strong>
        </div>

         <button
  type="button"
  className="add-btn"
  onClick={() => {
    console.log("Clicked:", product.name);
    addToCart(product);
  }}
>
  + Add
</button>
      </div>
    </div>
  );
}

export default ProductCard;