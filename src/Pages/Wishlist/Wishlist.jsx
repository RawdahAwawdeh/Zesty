
import { useEffect, useState } from "react";
import ProductCard from "../../Component/ProductCard/ProductCard";
import "./Wishlist.css";

function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const getWishlist = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://knowledgeshop.runasp.net/api/Wishlist",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Accept-Language": "en",
            },
          }
        );

        const data = await response.json();

        console.log("Full Wishlist Data:", data);

        if (!response.ok) {
          throw new Error(data.message || "Failed to load Wishlist");
        }

        const wishlistProducts =
          data.response?.items ??
          data.response?.data ??
          [];

        setProducts(
          wishlistProducts.map((product) => ({
            ...product,
            id: product.id ?? product.productId,
          }))
        );
      } catch (error) {
        console.log("Wishlist Error:", error);
      } finally {
        setLoading(false);
      }
    };

    getWishlist();
  }, []);


  const removeFromWishlist = async (productId) => {
    const token = localStorage.getItem("token");

    try {
      console.log("Product ID to delete:", productId);

      const response = await fetch(
        `https://knowledgeshop.runasp.net/api/Wishlist/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "Accept-Language": "en",
          },
        }
      );

      console.log("Delete Status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.log("Delete API Error:", errorText);
        throw new Error("Failed to delete product");
      }

      setProducts((prev) =>
        prev.filter(
          (product) =>
            String(product.productId ?? product.id) !==
            String(productId)
        )
      );

      console.log("Product deleted successfully");
    } catch (error) {
      console.log("Remove Wishlist Error:", error);
    }
  };

  if (loading) {
    return <h2>Loading Wishlist...</h2>;
  }

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>

      {products.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="products-container">
          {products.map((product) => (
            <div className="wishlist-item" key={product.id}>
              <ProductCard
                product={product}
              />

              <button
                type="button"
                className="remove-btn"
                onClick={() =>
                  removeFromWishlist(
                    product.productId ?? product.id
                  )
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
