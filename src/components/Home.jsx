import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "./Home.css";
import iphoneImg from '../assets/iphoneImg.png'

const Home = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/carts")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.carts[0].products); // first cart products
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="home-container">
     
    {/* Banner Section with Aside Bar */}
<section className="banner-section">
  {/* Aside Bar */}
  <aside className="aside-bar">
    <ul>
      <li>Women's Fashion</li>
      <li>Men's Fashion</li>
      <li>Electronics</li>
      <li>Home & Lifestyle</li>
      <li>Medicine</li>
      <li>Sports & Outdoor</li>
      <li>Baby’s & Toys</li>
      <li>Groceries & Pets</li>
      <li>Health & Beauty</li>
    </ul>
  </aside>

   <div className="hero-banner">
        {/* <h1>iPhone 14 Series</h1>
        <p>Up to 10% off Voucher</p> */}
        <img src={iphoneImg} alt="" />
        <button>Shop Now</button>
      </div>
</section>


     
      <section>
        <h2>🔥 Flash Sales</h2>
        <div className="product-grid">
          {products.slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
        <button className="view-btn">View All Products</button>
      </section>

   
      <section>
        <h2>📂 Browse By Category</h2>
        <div className="category-grid">
          <div className="category-card">Phones</div>
          <div className="category-card">Computers</div>
          <div className="category-card">Smartwatch</div>
          <div className="category-card">Camera</div>
          <div className="category-card">Headphones</div>
          <div className="category-card">Gaming</div>
        </div>
      </section>

 
      <section>
        <h2>🔥 Best Selling Products</h2>
        <div className="product-grid">
          {products.slice(0, 4).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

     
      <section>
        <h2>🛒 Explore Our Products</h2>
        <div className="product-grid">
          {products.slice(0, 6).map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

     
      <section className="new-arrival">
        <h2>✨ New Arrival</h2>
        <div className="new-grid">
          <div className="new-card">PlayStation</div>
          <div className="new-card">Women's Collection</div>
          <div className="new-card">Speakers</div>
          <div className="new-card">Perfume</div>
        </div>
      </section>


       
<section className="features-section" style={{
    margin: "5px 0"
}}>
  <div className="feature-card">
    <h3>🚚 Free and Fast Delivery</h3>
    <p>Free delivery for all orders over $100</p>
  </div>
  <div className="feature-card">
    <h3>📞 24/7 Customer Service</h3>
    <p>Friendly 24/7 customer support</p>
  </div>
  <div className="feature-card">
    <h3>💰 Money Back Guarantee</h3>
    <p>We return money within 30 days</p>
  </div>
</section>



    </div>
  );
};

export default Home;
