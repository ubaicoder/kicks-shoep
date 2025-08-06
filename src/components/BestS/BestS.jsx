import React from "react";

import { Best } from "./Best.js";
import Bestcart from "./Bestcart";

function BestS() {
  return (
    <>
      <div>
        <h1 className="my-5  text-center px-5">Best Selling</h1>
        <div className="container px-5">
          <div className="row">
            {Best.map((product, key) => (
              <div className="col-lg col-md-6 col-sm-12 mb-4">
                <Bestcart data={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default BestS;
