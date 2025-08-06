import React, { useState } from "react";
import "./Nav.css";
import { Link } from "react-router-dom";
import { useCartContext } from "../../context/cart_context";
import { useAuth0 } from "@auth0/auth0-react";

function Nav(props) {
  const [count, setCount] = useState(0);
  const { cart } = useCartContext();
  const { isAuthenticated, logout, loginWithRedirect, user, isLoading } =
    useAuth0();

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <nav
      id="first"
      className="navbar sticky-top navbar-expand-lg navbar-light bg-light border-bottom py-3 rounded"
    >
      <div className="container">
        {/* Brand */}
        <h2 className="navbar-brand fw-bolder h1">
          {isAuthenticated ? `Welcome, ${user.name}` : "Kicks"}
        </h2>

        {/* Toggle Button for Mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse collapse4 navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="categoriesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories
              </a>
              <ul
                className="dropdown-menu"
                aria-labelledby="categoriesDropdown"
              >
                <li>
                  <Link to="/categories/sneakers" className="dropdown-item">
                    Sneakers
                  </Link>
                </li>
                <li>
                  <Link to="/categories/sport" className="dropdown-item">
                    Sports Shoes
                  </Link>
                </li>
                <li>
                  <Link to="/categories/women" className="dropdown-item">
                    Ladies Shoes
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/BestS" className="nav-link">
                Best Selling
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
            </li>
          </ul>

          {/* Authentication Buttons */}
          <div className="d-flex btn6">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  className="btn btn-outline-primary fw-bold"
                  onClick={() => {
                    logout({ returnTo: window.location.origin });
                  }}
                >
                  Log Out
                </button>
                <div className="new4 position-relative d-flex justify-content-center align-items-center">
                  <Link to="/shopingcart">
                    <i class="fa-solid fa-cart-shopping"></i>
                  </Link>
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-secondary rounded-circle">
                    {cart.length}
                  </span>
                </div>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-outline-primary fw-bold"
                onClick={() => {
                  loginWithRedirect();
                }}
              >
                Log In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
