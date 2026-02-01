import portfoliocss from './portfolio.module.css';
import image from "../../assets/avataaars.svg";

export default function portfolio() {
  return (
      <div className="container-fluid">
  <div className="row">
    <div className="col  bg-white text-center text-dark d-flex justify-content-center pt-5 position-relative">
      <div>
        <h2>PORTOFOLIO COMPONENT</h2>
        <div className={portfoliocss.divider} />
        <i className="fa-solid fa-star my-3" />
        <div className={portfoliocss.dividerleft} />
      </div>
    </div>
  </div>
  <div className="container">
    <div className="row">
      <div className="col-md-4">
     <div className="card  h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card  h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
    <div className="col-md-4">
     <div className="card h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card  h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
      <div className="col-md-4">
     <div className="card h-75">
  <img className="card-img-top h-100" src={image} alt="Title" />
  
</div>

     

      </div>
    </div>
  </div>
</div>

  )
}
