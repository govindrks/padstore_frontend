import React from "react";
import ProductCard from "../components/ProductCard";
import productImage from "../assets/WhatsApp Image 2026-03-07 at 7.19.43 PM.jpeg";

const products = [
  {
    id: 1,
    title: "Nari Plus Ultra Soft Pads",
    subtitle: "Pack of 30 | Cottony top sheet",
    rating: 4.4,
    reviews: "12,492",
    price: 299,
    mrp: 499,
    discount: 40,
    delivery: "Free delivery by tomorrow",
    sizes: ["S", "M", "L", "XL"],
    image: productImage,
  },
  {
    id: 2,
    title: "Night Guard Maxi Pads",
    subtitle: "Pack of 20 | Wider back coverage",
    rating: 4.2,
    reviews: "8,150",
    price: 249,
    mrp: 399,
    discount: 37,
    delivery: "Free delivery in 2 days",
    sizes: ["M", "L", "XL"],
    image: productImage,
  },
  {
    id: 3,
    title: "Active Day Slim Pads",
    subtitle: "Pack of 40 | Leak lock channels",
    rating: 4.5,
    reviews: "15,031",
    price: 349,
    mrp: 549,
    discount: 36,
    delivery: "Free delivery by tomorrow",
    sizes: ["S", "M", "L"],
    image: productImage,
  },
  {
    id: 4,
    title: "Sensitive Skin Care Pads",
    subtitle: "Pack of 24 | Fragrance free",
    rating: 4.1,
    reviews: "4,299",
    price: 279,
    mrp: 449,
    discount: 38,
    delivery: "Free delivery in 2 days",
    sizes: ["M", "L", "XL"],
    image: productImage,
  },
  {
    id: 5,
    title: "Travel Mini Combo",
    subtitle: "Mini pouch + 12 ultra-thin pads",
    rating: 4.3,
    reviews: "3,980",
    price: 199,
    mrp: 319,
    discount: 37,
    delivery: "Free delivery in 3 days",
    sizes: ["S", "M"],
    image: productImage,
  },
  {
    id: 6,
    title: "Monthly Saver Pack",
    subtitle: "Pack of 60 | Value combo",
    rating: 4.6,
    reviews: "22,114",
    price: 499,
    mrp: 799,
    discount: 37,
    delivery: "Free delivery by tomorrow",
    sizes: ["M", "L", "XL"],
    image: productImage,
  },
];

const offerCards = [
  {
    title: "Nari Rewards",
    detail: "Earn 5% back on every pad combo purchase",
  },
  {
    title: "Bank Discount",
    detail: "10% instant discount on UPI and card payments",
  },
  {
    title: "Combo Deals",
    detail: "Buy 2 monthly packs and get a free liner set",
  },
  {
    title: "Fast Delivery",
    detail: "Most products delivered within 24 hours",
  },
];

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-banner">
        <div className="hero-content">
          <p className="hero-eyebrow">Health Store Specials</p>
          <h1>Everyday Comfort Essentials</h1>
          <p>
            Get the best deals on sanitary pads, liners, and monthly care
            bundles, delivered quickly with same-day dispatch across major
            cities.
          </p>
          <button type="button" className="hero-cta">
            Shop Deals
          </button>
        </div>
        <div className="hero-image">
          <img src={productImage} alt="Sanitary pad product bundle" />
        </div>
      </section>

      <section className="deal-strip">
        {offerCards.map((offer) => (
          <article className="deal-card" key={offer.title}>
            <h3>{offer.title}</h3>
            <p>{offer.detail}</p>
          </article>
        ))}
      </section>

      <section className="products-section">
        <div className="section-head">
          <h2>Top Picks For You</h2>
          <button type="button">View All</button>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
