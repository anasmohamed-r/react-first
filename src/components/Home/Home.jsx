import Navbar from "../navbar/navbar";
import Layout from "../outlet/Layout";
import image from "../../assets/avataaars.svg";
import homecss from "./home.module.css";

export default function home() {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col min-vh-100 bg-success text-center text-white d-flex justify-content-center align-items-center position-relative">
            <div>
              <img src={image} alt="Avatar" className="mb-3" />
              <h2>Start Framework</h2>
              <div className={homecss.divider}></div>
              <i className="fa-solid fa-star my-3"></i>
              <div className={homecss.dividerleft}></div>
              <p>Graphic Artist - Web Designer - Illustrator</p>
            </div>
          </div>

          
        </div>
      </div>
    </>
  );
}
