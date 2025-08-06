import React from "react";
import  SportProd  from "./SportProd";
import Sportcart from "./Sportcart";

function Sport() {
  return (
    <>
      <div>
        <h1 className="mt-3 my-5 display-3 text-center">Products</h1>
        <div className="container">
          <div className="row">
            {SportProd.map((product, key) => (
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={key}>
                <Sportcart data={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Sport;
