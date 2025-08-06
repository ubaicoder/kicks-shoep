import React from "react";
import  SneakerProd  from "./SneakerProd";
import Sneakcart from "./Sneakcart";
import "./Sneakcart.css";

function Sneak() {
  return (
    <>
      <div>
        <h1 className="my-5 display-3 text-center">Products</h1>
        <div className="container">
          <div className="row">
            {SneakerProd.map((product, key) => (
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={key}>
                <Sneakcart data={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Sneak;
