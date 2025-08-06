import Nav from "./components/Navbar/Nav";
import Contact from "./components/Contact/Contact";
import Hero from "./components/Hero/Hero";
import BestS from "./components/BestS/BestS";
import End from "./components/End/End";
import Sneak from "./components/Sneakers/Sneak";
import Sport from "./components/SportS/Sport";
import Ladies from "./components/LadiesS/Ladies";
import Sdetail from "./components/Sneakers/SneakerDetail";
import Spdetail from "./components/SportS/SportDetail";
import Cart from "./components/Cart/Cart";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LadiesDetail from "./components/LadiesS/LadiesDetail";
import Bestdeatil from "./components/BestS/Bestdeatil";
import Payment from "./components/Payment/Payment";


function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Nav />
          <Hero />
          <BestS />
          <End />
        </>
      ),
    },
    {
      path: "/contact",
      element: (
        <>
          <Nav />
          <Contact />
        </>
      ),
    },
    {
      path: "/BestS",
      element: (
        <>
          <Nav />
          <BestS />
        </>
      ),
    },

    {
      path: "/categories/sneakers",
      element: (
        <>
          <Nav />
          <Sneak />
        </>
      ),
    },
    {
      path: "/categories/sport",
      element: (
        <>
          <Nav />
          <Sport />
        </>
      ),
    },
    {
      path: "/categories/women",
      element: (
        <>
          <Nav />
          <Ladies />
        </>
      ),
    },
    {
      path: "/sneaker/:id",
      element: (
        <>
          <Nav />
          <Sdetail />
        </>
      ),
    },
    {
      path: "/sport/:id",
      element: (
        <>
          <Nav />
          <Spdetail />
        </>
      ),
    },
    {
      path: "/ladies/:id",
      element: (
        <>
          <Nav />
          <LadiesDetail />
        </>
      ),
    },
    {
      path: "/cart",
      element: (
        <>
          <Nav />
          <Cart />
        </>
      ),
    },
    {
      path: "/shopingcart",
      element: (
        <>
          <Nav />
          <Cart />
        </>
      ),
    },
    {
      path: "/best/:id",
      element: (
        <>
        <Nav />
        <Bestdeatil />
        </>
      )
    },
    {
      path: "/payment",
      element: (
        <Payment />
      )
    }
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
