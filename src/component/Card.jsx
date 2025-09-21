import React from 'react';

function Card({ detail }) {
    // console.log(detail);
  // Handle no data or empty array
  if (!detail || detail.length === 0) {
      
    if (!detail){
    return (
      <h1 className="text-center text-3xl font-bold mt-10 text-green-500 ">
        Find your favorite recipes!
      </h1>
    );
      }
      
       
    
  
  
  }

  return (
    <div className="p-4 bg-white min-h-screen w-full">
      <div className="grid gap-6 grid-cols-1  md:grid-cols-2 lg:grid-cols-3 ">
        {detail.map((item) => (
          <div
            key={item.idMeal}
            className="bg-gray-300 border border-gray-200 rounded-xl shadow-md hover:shadow-xl transition duration-300 flex flex-col"
          >
            {/* Recipe Image */}
            <img
              className="w-full h-48 object-cover rounded-t-xl"
              src={item.strMealThumb}
              alt={item.strMeal}
            />

            {/* Content */}
            <div className="p-4 flex flex-col justify-between flex-1">
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.strMeal}
                </h2>
                {item.strCategory && (
                  <p className="text-sm text-gray-600 mb-2">
                    Category: {item.strCategory}
                  </p>
                )}
              </div>
<p className='text-gray-700 mb-4 flex-1'>
   see video: <a className='text-blue-500 underline' href={item.strYoutube} target="_blank"  rel="noopener noreferrer">{item.strYoutube}</a>
</p>
            
              <button
                className="mt-auto w-40 bg-gradient-to-b from-orange-500 vi-black to-green-600  text-white text-sm font-semibold py-2 px-4 rounded-md transition cursor-pointer"
                onClick={() =>
                  window.open(
                    item.strSource || `https://www.themealdb.com/meal/${item.idMeal}`,
                    '_blank'
                  )
                }
              >
                View Recipe
              </button>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  
}

export default Card;
