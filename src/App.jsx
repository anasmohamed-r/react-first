import { useState } from "react";

import "./App.css";

import Layout from "./components/outlet/Layout.jsx";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";

import Home from "./components/Home/Home.jsx";

import About from "./components/About/About.jsx";

import Portfolio from "./components/portfolio/portfolio.jsx";

import Contact from "./components/Contact/Contact.jsx";




function App() {

  const router = createBrowserRouter([
    {path: "/", element: <Layout/>,children:[
      {path: "/", element: <Home/>},
      {path: "/about", element: <About/>},
  {path: "/portfolio", element: <Portfolio/>},
  {path: "/contact", element: <Contact/>},
    ]},
  
]);
  return (
    <>
    <RouterProvider router={router}>
      
    </RouterProvider>
    
    </>
  );
}

export default App;
