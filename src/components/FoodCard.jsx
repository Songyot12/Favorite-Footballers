import React from 'react';

function FoodCard(props) {
 
  const { name, position, club, price, image } = props.data;

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3">
      <div className="card h-100 shadow-sm border border-light-subtle rounded-3 overflow-hidden bg-white text-center">
        
        
        <img 
          src={image} 
          className="card-img-top" 
          alt={name} 
          style={{ height: '160px', objectFit: 'cover' }}
        />
       
        <div className="card-body d-flex flex-column justify-content-between p-3">
          <div>
            <h5 className="card-title fw-bold fs-5 mb-3 text-dark">{name}</h5>
            <p className="card-text text-muted small mb-1">ตำแหน่ง: {position}</p>
            <p className="card-text text-muted small mb-4">สโมสร: {club}</p>
          </div>
          
          <div className="border-top pt-2 mt-2">
            <span className="fw-bold text-primary fs-6">
              ค่าตัว: {price}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default FoodCard;