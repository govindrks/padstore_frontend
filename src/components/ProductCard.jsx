import React, { useState } from "react";

const ProductCard = ({ product }) => {
  const [size, setSize] = useState(product.sizes[0]);

  const buyProduct = () => {
    alert(`Added ${product.title} (${size}) to cart`);
  };

  return (
    <article className="fk-product-card">
      <div className="fk-card-image-wrap">
        <img src={product.image} alt={product.title} />
        <span className="fk-discount-tag">{product.discount}% off</span>
      </div>

      <div className="fk-card-body">
        <h3>{product.title}</h3>
        <p className="fk-subtitle">{product.subtitle}</p>
        <p className="fk-rating">
          {product.rating} * | {product.reviews} ratings
        </p>

        <div className="fk-pricing">
          <span className="fk-price">Rs {product.price}</span>
          <span className="fk-mrp">Rs {product.mrp}</span>
        </div>

        <div className="fk-size-row">
          {product.sizes.map((currentSize) => (
            <button
              type="button"
              className={`fk-size-btn${size === currentSize ? " active" : ""}`}
              onClick={() => setSize(currentSize)}
              key={currentSize}
            >
              {currentSize}
            </button>
          ))}
        </div>

        <p className="fk-delivery">{product.delivery}</p>

        <button type="button" className="fk-buy-btn" onClick={buyProduct}>
          Add to Cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
