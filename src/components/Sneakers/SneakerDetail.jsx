import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import data from "./SneakerProd.js";
import "./SneakerDetail.css";
import { useCartContext } from "../../context/cart_context.jsx";
import { useAuth0 } from "@auth0/auth0-react";

function SneakerDetail() {
  const { addToCart} = useCartContext();
  const [size, setSize] = useState("Select Size");
  const params = useParams();
  const { isAuthenticated, logout, loginWithRedirect, user, isLoading } = useAuth0();
  const { b_name, s_name, price, img1, img2, img3, infor1, infor2, infor3, infor4, infor5 } = data || {};


  if (!data[params.id]) {
    return <h2>Product not found</h2>;
  }

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-6">
            <div
              id="carouselExample"
              className="carousel slide"
              data-bs-wrap="true"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={data[params.id]?.img1}
                    className="d-block w-80 img-fluid"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={data[params.id]?.img2}
                    className="d-block w-80 img-fluid"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={data[params.id]?.img3}
                    className="d-block w-80 img-fluid"
                    alt="..."
                  />
                </div>
              </div>
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="prev"
                style={{ top: "50%", transform: "translateY(-50%)" }}
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExample"
                data-bs-slide="next"
                style={{ top: "50%", transform: "translateY(-50%)" }}
              >
                <span className="carousel-control-next-icon"></span>
              </button>

              <div className="carousel-indicators">
                <button
                  type="button"
                  className="active"
                  data-bs-target="#carouselExample"
                  data-bs-slide-to="0"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExample"
                  data-bs-slide-to="1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExample"
                  data-bs-slide-to="2"
                ></button>
              </div>
            </div>
          </div>

          <div className="col-lg-6 c10">
            <h6 className="fw-bold h4 mt-3">{data[params.id]?.b_name}</h6>
            <h4>{data[params.id]?.s_name}</h4>
            <h6>₹{data[params.id]?.price}</h6>
            <p>MRP inclusive of all taxes</p>

            <p>
              Never mess with a classic. Keep heritage on your feet with a
              white-on-white look that will never go out of style.
            </p>
            <ul>
              <li>{data[params.id]?.infor1}</li>
              <li>{data[params.id]?.infor2}</li>
              <li>{data[params.id]?.infor3}</li>
              <li>{data[params.id]?.infor4}</li>
              <li>{data[params.id]?.infor5}</li>
            </ul>
            <div className="dropdown mt-4">
              <button
                className="btn btn-light dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                {size}
              </button>
              <ul className="dropdown-menu">
                {["UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"].map(
                  (s) => (
                    <li key={s}>
                      <a
                        className="dropdown-item"
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setSize(s);
                        }}
                      >
                        {s}
                      </a>
                    </li>
                  )
                )}
              </ul>
              <button className="btn btn-light new2">
                <i className="fa-solid fa-star"></i> Add to Wishlist
              </button>
              <button className="btn btn-light">
                <i className="fa-regular fa-circle-xmark"></i> No Returns
              </button>
            </div>
            <div className="addtobag mt-3">
              {isAuthenticated ? (
              <button className="btn btn-dark">
                <Link
                  className="link-styles"
                  to="/cart"
                  onClick={() =>
                    addToCart(
                      params.id,
                      data[params.id].price,
                      data[params.id].s_name,
                      size,
                      data[params.id].img1
                    )
                  }
                >
                  Add to Bag
                </Link>
              </button>
              ) : (
                <button
                  className="btn btn-dark"
                  onClick={() => loginWithRedirect()}
                >
                  Log In to Add to Bag
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SneakerDetail;
