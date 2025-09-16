import React from "react";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <h4>{product.title}</h4>
      <p className="price">${product.price}</p>
      <p className="discount">Discount: {product.discountPercentage}%</p>
      <p className="rating">⭐ {product.rating}</p>
    </div>
  );
};

export default ProductCard;
