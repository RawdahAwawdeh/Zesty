
import { useParams } from "react-router";
import "./ProductDetails.css";
import { useEffect, useState, useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import { Heart } from "lucide-react";


function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [favorite, setFavorite] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await fetch(
          `https://knowledgeshop.runasp.net/api/Products/${id}`,
          {
            headers: {
              "Accept-Language": "en",
            },
          }
        );

        const data = await response.json();

        console.log("Product Details:", data);

        setProduct(data.response);
        setFavorite(data.response?.isInWishlist || false);

      } catch (error) {
        console.log("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [id]);


  const handleWishlist = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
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
        throw new Error(data.message || "Wishlist failed");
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

  if (loading) return <h2>Loading Product...</h2>;

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-details-page">
      <img src={product.image} alt={product.name} />

      <div className="product-info-details">
        <h1>{product.name}</h1>

        <div className="detail-price">
          <strong>${product.finalPrice}</strong>

          {product.discount > 0 && (
            <>
              <del>${product.price}</del>
              <span>{product.discount}% OFF</span>
            </>
          )}
        </div>

        <p>⭐ Rating: {product.rate}</p>
        <p>Reviews: {product.reviewsCount ?? 0}</p>
        <p>Brand: {product.brandName || "N/A"}</p>
        <p>SubCategory: {product.subCategoryName || "N/A"}</p>

        <button
          className="add-to-cart-btn"
          onClick={() => addToCart(product)}
        >
          + Add to Cart
        </button>

        <button className="wishlist-btn" onClick={handleWishlist}>
  <Heart
    size={20}
    color={favorite ? "#f15b45" : "#777777"}
    fill={favorite ? "#f15b45" : "none"}
  />
  {favorite ? "Added to Wishlist" : "Add to Wishlist"}
</button>
      </div>
    </div>
  );
}

export default ProductDetails;



