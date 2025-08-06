import React from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'
function Hero() {
  return (
    <>
    <section id="second">
    <div className="container c2 px-5">
      <div className="row">
        <div className="col-12">
          <h1 className='infomain'>STEP INTO STYLE, WITH EVERY PAIR!!!</h1>
          
          <div className="press">
            <Link to="/categories/sport"><button className="btn btn-light sM">Shop Men</button></Link>
            <Link to="/categories/women"><button className="btn btn-light sW">Shop Women</button></Link>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div className="container c8 mt-4 px-5">
    <div className="row">
      <div className="col-lg">
        <h3 className='mt-2 fw-bold h2'>Various Brands</h3>
      </div>
    </div>
  </div>

  <section id="Bran">
    <div className="container imgcon px-5">
      <div className="row">
        <div className="col-lg-2 col-sm-12">
          <img src="./nikelogo.jpg" className='img-fluid w-75' alt="" />
        </div>
        <div className="col-lg-2 col-sm-12">
          <img src="./adidaslogo.jpg" className='img-fluid  w-75' alt="" />
        </div>
        <div className="col-lg-2 col-sm-12">
          <img src="./pumalogo.jpg" className='img-fluid w-75' alt="" />
        </div>
        <div className="col-lg-2 col-sm-12">
          <img src="./filaslogo.jpg" className='img-fluid w-75' alt="" />
        </div>
        <div className="col-lg-2 col-sm-12">
          <img src="./lacostelogo.jpg" className='img-fluid w-75' alt="" />
        </div>
        <div className="col-lg-2 col-sm-12">
          <img src="./kappalogo.jpg" className='img-fluid w-75' alt="" />
        </div>
      </div>
    </div>
  </section>

 <div className="container c3 mt-4 px-5">
    <div className="row">
      <div className="col-lg">
        <h4 className='fw-bold text-center h2'>....And Many More</h4>
      </div>
    </div>
  </div>

  <hr />
    </>
  )
}

export default Hero