
import { useState, useEffect } from "react";
import ProductCard from "../../Component/ProductCard/ProductCard";

import "./Home.css";
import { useNavigate } from "react-router";

function Home() {
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentBanner, setCurrentBanner] = useState(0);
const navigate = useNavigate();

  useEffect(() => {
    fetch("https://knowledgeshop.runasp.net/api/Home?limit=10&sectionLimit=8", {
      headers: {
        "Accept-Language": "en",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setHomeData(data.response);
      })
      .catch((error) => {
        console.log("Error:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!homeData) {
    return <h2>Something went wrong!</h2>;
  }

  return (
    <>
      
    
{homeData.banners?.length > 0 && (
  <div className="banner-slider">
    <img
  src={homeData.banners[currentBanner].image}
  alt={homeData.banners[currentBanner].title}
  onClick={() => {
    const banner = homeData.banners[currentBanner];

    if (banner.linkType === "Category") {
      navigate(`/Categories/${banner.linkValue}`);
    }
  }}
  style={{ cursor: "pointer" }}
/>

    

    <button
      onClick={() =>
        setCurrentBanner(
          (currentBanner - 1 + homeData.banners.length) %
            homeData.banners.length
        )
      }
    >
      ❮
    </button>

    <button
      onClick={() =>
        setCurrentBanner(
          (currentBanner + 1) % homeData.banners.length
        )
      }
    >
      ❯
    </button>
  </div>
)}

      <div className="home-page">

     
        <h2>Categories</h2>

        <div className="categories-container">
         {homeData.categories?.map((category) => (
  <div
    className="category-card"
    key={category.id}
    onClick={() => navigate(`/Categories/${category.id}`)}
    style={{ cursor: "pointer" }}
  >
    <img src={category.image} alt={category.name} />

    <h3>{category.name || `Category ${category.id}`}</h3>

    <p>{category.productsCount} Products</p>
  </div>
          ))}
        </div>

      
        <h2>Deals</h2>

        <div className="products-container">
          {homeData.deals?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <h2>Best Sellers</h2>

        <div className="products-container">
          {homeData.bestSellers?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <h2>New Arrivals</h2>

        <div className="products-container">
          {homeData.newArrivals?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        
        <h2>Top Rated</h2>

        <div className="products-container">
          {homeData.topRated?.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

       
        {homeData.categorySections?.map((section) => (
  <section className="category-section" key={section.categoryId}>

    <div className="section-header">
      <h2>{section.categoryName}</h2>

      <button
        onClick={() =>
          navigate(`/Categories/${section.categoryId}`)
        }
      >
        View All
      </button>
    </div>

    <div className="products-container">
      {section.products?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>

  </section>
))}

            

      </div>
    </>
  );
}

export default Home;
