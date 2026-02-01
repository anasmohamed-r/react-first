import footercss from './footer.module.css';

export default function footer() {
  return (
    <>

    <div className={`${footercss.footerbg} text-white text-center py-5`}>
        <div className="container my-2">
            <div className="row">
                <div className="col-md-4">
                    <h3>location</h3>
                    <p>2215 John Daniel Drive</p>
                    <p>Clark, MO 65243</p>
                </div>
                   
                   <div className="col-md-4">
                    <h3>AROUND THE WEB</h3>
                    <div className="d-flex justify-content-center gap-3 align-content-center mt-3">
                        <i className="fa-brands fa-facebook-f ps-2 pe-3 pt-2 pb-2 border border-white rounded-circle text-center "></i>
                        <i className="fa-brands fa-twitter ps-2 pe-4 pt-2 pb-2 border border-white rounded-circle"></i>
                        <i className="fa-brands fa-linkedin-in ps-2 pe-4 pt-2 pb-2  border border-white rounded-circle"></i>
                        <i className="fa-brands fa-dribbble ps-2 pe-4 pt-2 pb-2  border border-white rounded-circle"></i>
                    </div>
                    
                </div>
                <div className="col-md-4">
                    <h3>ABOUT FREELANCER</h3>
                    <p>Freelance is a free to use, licensed Bootstrap theme created</p>
                    <p>by Route</p>
                </div>
            </div>
        </div>
    </div>
    <div className={`${footercss.footerbgg} text-white text-center p-3`}>

      <p>© 2024 My Website. All rights reserved.</p>
    </div>
    
    </>
  )
}
