import React from "react";
import  LadiesProd  from "./LadiesProd";
import LadiesCart from "./LadiesCart";
function Ladies() {
  return (
    <>
      <div>
        <h1 className="mt-3 my-5 display-3 text-center">Products</h1>
        <div className="container">
          <div className="row">
            {LadiesProd.map((product, key) => (
              <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={key}>
                <LadiesCart data={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Ladies;
