import React, { useState } from "react";
import "./Details.css";
import { Link } from "react-router-dom";

function Details(props) {
  const [size, setSize]=useState("Select Size");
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
                    src={props.img1}
                    className="d-block w-80 img-fluid"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={props.img2}
                    className="d-block w-80 img-fluid"
                    alt="..."
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={props.img3}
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
            <h6 className="fw-bold h5">{props.bname}</h6>
            <h4>{props.sname}</h4>
            <h6>{props.price}</h6>
            <p>MRP inclusive of all taxes</p>

            <p>
              Never mess with a classNameic. Keep heritage on your feet with a
              white-on-white look that will never go out of style.
            </p>
            <ul>
              <li>{props.info1}</li>
              <li>{props.info2}</li>
              <li>{props.info3}</li>
              <li>{props.info4}</li>
              <li>{props.info5}</li>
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
                <li>
                  <a className="dropdown-item" href="#" onClick={()=>setSize("UK 7")}>
                    UK 7
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#" onClick={()=>setSize("UK 8")}>
                    UK 8
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#" onClick={()=>setSize("UK 9")}>
                    UK 9
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#" onClick={()=>setSize("UK 10")}>
                    UK 10
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#" onClick={()=>setSize("UK 11")}>
                    UK 11
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#" onClick={()=>setSize("UK 12")}>
                    UK 12
                  </a>
                </li>
              </ul>
              <button className="btn btn-light new2">
                <i class="fa-solid fa-star"></i> Add to Wishlist
              </button>
              <button className="btn btn-light">
                <i class="fa-regular fa-circle-xmark"></i> No Returns
              </button>
            </div>
            <div className="addtobag mt-3">
              <button className="btn btn-dark"><Link className={"link-styles"} to="/cart">Add to Bag</Link></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Details;
