import contactcss from './contact.module.css';


export default function contact() {
  return (
    <>
    <div className="container-fluid">
        <div className="row">
          <div className="col  bg-white text-center text-dark d-flex justify-content-center pt-5 position-relative">
            <div>
              <h2>CONTACT SECTION</h2>
              <div className={contactcss.divider}></div>
              <i className="fa-solid fa-star my-3"></i>
              <div className={contactcss.dividerleft}></div>
              
            </div>
            
          </div>
        </div>
    <div className="container mt-5 w-50">
          <form>
            <div className="input-group mb-5">
  
  <input type="text" className="form-control border-0 border-bottom" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
</div>

<div className="input-group mb-5">
  
  <input type="number" className="form-control border-0 border-bottom" placeholder="UserAge" aria-label="age" aria-describedby="basic-addon1" />
</div>

  <div className="input-group mb-5">
    
    <input type="email" className="form-control border-0 border-bottom" placeholder='EmailAddress' id="exampleInputEmail1" aria-describedby="emailHelp" />
    
  </div>
  <div className="input-group mb-4">
    
    <input type="password" className="form-control border-0 border-bottom" placeholder='Password' id="exampleInputPassword1" />
  </div>
 
  <button type="submit" className={`btn ${contactcss.mybtn} mb-5 mt-2`}>send message</button>
</form>
    </div>

      </div>
    </>
  )
}
