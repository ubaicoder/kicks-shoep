import React from "react";
import { Link } from "react-router-dom";
import "./Sportcart.css";
function Sportcart(props) {
  const {
    id,
    b_name,
    s_name,
    price,
    infor1,
    infor2,
    infor3,
    infor4,
    infor5,
    img1,
    img2,
    img3,
  } = props.data;
  return (
    <>
      <div className="card cdss">
        <img src={img1} alt="" className="img-fluid card-img-top" />
        <div className="card-body">
          <h5 className="card-title">{s_name}</h5>
          <p className="card-text">₹{price}</p>
          <Link className="btn btn-primary" to={`/sport/${id}`}>Buy Now</Link>
        </div>
      </div>
    </>
  );
}

export default Sportcart;
