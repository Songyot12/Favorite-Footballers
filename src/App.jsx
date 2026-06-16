import React from 'react';
import foods from "./data/Food"; 
import FoodCard from './components/FoodCard';

function App() {
  return (
    <div className="container py-5">
      
      {/* หัวข้อเว็บ */}
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-dark mb-3">My Favorite Footballers</h1>
      </div>


      <div className="row g-4 justify-content-center">
        {foods.map((item) => (
          
          <FoodCard key={item.id} data={item} />
        ))}
      </div>

    </div>
  );
}

export default App;