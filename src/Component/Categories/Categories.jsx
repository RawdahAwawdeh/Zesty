
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import ProductCard from "../../Component/ProductCard/ProductCard";
import "./Categories.css";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(false);

  const navigate = useNavigate();
  const { categoryId } = useParams();

 
  useEffect(() => {
    const getCategories = async () => {
      try {
        const response = await fetch(
          "https://knowledgeshop.runasp.net/api/Categories",
          {
            headers: {
              "Accept-Language": "en",
            },
          }
        );

        const data = await response.json();
        setCategories(data.response.data);
      } catch (error) {
        console.log("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    getCategories();
  }, []);


  useEffect(() => {
    if (!categoryId) {
      setProducts([]);
      return;
    }

    const getProducts = async () => {
      setProductsLoading(true);

      try {
        const response = await fetch(
          `https://knowledgeshop.runasp.net/api/Products?categoryId=${categoryId}`,
          {
            headers: {
              "Accept-Language": "en",
            },
          }
        );

        const data = await response.json();

        console.log("Category Products:", data);

        setProducts(data.response.data || []);
      } catch (error) {
        console.log("Error:", error);
        setProducts([]);
      } finally {
        setProductsLoading(false);
      }
    };

    getProducts();
  }, [categoryId]);

  if (loading) {
    return <h2>Loading Categories...</h2>;
  }

  const selectedCategory = categories.find(
    (category) => String(category.id) === categoryId
  );

  return (
    <div className="categories-page">
      {!categoryId ? (
        <>
          <h1>All Categories</h1>

          <div className="categories-container">
            {categories.map((category) => (
              <div
                className="category-card"
                key={category.id}
                onClick={() => navigate(`/categories/${category.id}`)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={category.image}
                  alt={category.name || "Category"}
                />
                <h3>{category.name || `Category ${category.id}`}</h3>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <h1>{selectedCategory?.name || "Category Products"}</h1>

         
          {productsLoading ? (
            <h2>Loading Products...</h2>
          ) : products.length > 0 ? (
            <div className="products-container">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <h2>No products found in this category.</h2>
          )}
        </>
      )}
    </div>
  );
}

export default Categories;
