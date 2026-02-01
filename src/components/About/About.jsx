import aboutcss from "./about.module.css";

export default function about() {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col min-vh-100 bg-success text-center text-white d-flex justify-content-center align-items-center position-relative">
            <div>
              <h2>ABOUT COMPONENTS</h2>
              <div className={aboutcss.divider}></div>
              <i className="fa-solid fa-star my-3"></i>
              <div className={aboutcss.dividerleft}></div>
              <div
                className="d-flex  align-items-center gap-5 justify-content-center mt-2"
              >
                <div className="text-center w-50"><p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes <br/> the complete source files including HTML,
                  CSS, and JavaScript as well as <br/> optional SASS stylesheets for
                  easy customization.
                </p></div>
                <div className="w-50">
                  <p>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes <br/> the complete source files including HTML,
                  CSS, and JavaScript as well as <br /> optional SASS stylesheets for
                  easy customization.
                </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
