import React, { use } from 'react'
import { useState } from 'react';
import Card from './Card';

function Main() {
const [data,setData] = useState();
const [search,setSearch] = useState("");
const [msg,setMsg] = useState("");


 const handleinput = (e) =>{
    setSearch(e.target.value);
 }

    const myFunc = async () => {

      if(search === ""){
        setMsg("Please enter a search term");
      }else {
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
        const jsondata = await get.json();
        // console.log(jsondata.meals);
        if(jsondata.meals){
        setData(jsondata.meals);
        setMsg("");
        }else{
          setData([]);
          setMsg("No recipes found. Try different keywords!");
        }
        
      }
    }
  return (
    
    <div>
        <div className="container flex flex-col items-center justify-center  bg-gradient-to-r bg-white px-4">
          <h1 className='mt-6 text-3xl font-semibold'>Cock Book 🍔</h1>
         <div className=" w-full max-w-xl bg-white border hover:border-orange-500 rounded-lg overflow-hidden shadow-sm flex justify-center m-auto mt-10">
  <input
  onChange={handleinput}
    type="text"
    placeholder="Search recipes..."
    className="flex-grow px-4 py-3 text-gray-800 placeholder-gray-400 focus:outline-none"
  />
  <button
  onClick={myFunc}
    className="bg-orange-500 hover:bg-orange-600 cursor-pointer text-white font-medium px-6 py-3 transition"
  >
    Search
  </button>
</div>
    </div>
    <h1 className='text-slate-700 text-3xl flex justify-center mt-16'>{msg}</h1>
    <Card detail={data}/>
    </div>
  )
}

export default Main
