import React from "react";
import "./End.css";
function End() {
  return (
    <>
      <section id="eco">
        <div className="container mt-5 new1 px-5">
          <div className="row">
            <div className="col-lg-6 col-sm-12 mt-4 p-auto text-center">
              <h4 className="mt-4 fw-bold">100% ECO-FRIENDLY PACKAGING</h4>
            </div>

            <div className="col-lg-6 col-sm-12 mt-4 px-5">
              <img src="./recycle.jpg" alt="" className="img-fluid mb-3 exo" />
            </div>
          </div>
        </div>
      </section>

      <div className="container mt-5 text-center st px-5">
        <div className="row">
          <div className="col-lg">
            <h3>WHAT PEOPLE LIKE ABOUT US</h3>
          </div>
        </div>
      </div>

      <div className="container mt-3 endd">
        <div className="row px-5">
          <div className="col-lg-4 col-sm-12">
            <h5>
            <i class="fa-solid fa-lock"></i> SECURE PAYMENT
            </h5>
          </div>

          <div className="col-lg-4 col-sm-12">
            <h5>
            <i class="fa-solid fa-truck"></i> EXPRESS DELIVERY
            </h5>
          </div>

          <div className="col-lg-4 col-sm-12">
            <h5>
            <i class="fa-solid fa-arrow-right-arrow-left"></i> FREE RETURN
            </h5>
          </div>
        </div>
      </div>
    </>
  );
}

export default End;
