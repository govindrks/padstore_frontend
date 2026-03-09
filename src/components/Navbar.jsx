import React from "react";
import { Link, NavLink } from "react-router-dom";

const categories = [
  "Sanitary Pads",
  "Menstrual Cup",
  "Panty Liners",
  "Intimate Wash",
  "Maternity Care",
  "Combo Packs",
];

const Navbar = () => {
  return (
    <header className="fk-header">
      <div className="fk-topbar">
        <Link to="/" className="fk-brand">
          <span className="fk-brand-name">PadStore</span>
          <span className="fk-brand-tag">
            Explore <strong>Premium</strong>
          </span>
        </Link>

        <form className="fk-search" onSubmit={(event) => event.preventDefault()}>
          <input
            type="search"
            placeholder="Search for pads, cups, liners and more"
            aria-label="Search products"
          />
        </form>

        <nav className="fk-actions" aria-label="Primary navigation">
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `fk-action-link${isActive ? " active" : ""}`
            }
          >
            Login
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `fk-action-link secondary${isActive ? " active" : ""}`
            }
          >
            Cart
          </NavLink>
        </nav>
      </div>

      <nav className="fk-category-bar" aria-label="Product categories">
        {categories.map((item) => (
          <button type="button" className="fk-category-item" key={item}>
            {item}
          </button>
        ))}
      </nav>
    </header>
  );
};

export default Navbar;
