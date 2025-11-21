import { useEffect, useState } from "react";
import RestaurentCard from "./RestaurentCard";
import Shimmer from "./Shimmer";
import {Link} from "react-router"

const Body = () => {
  const [list, setList] = useState([]);
  const [filterRestuarent,setFilterRestuarent]=useState([])
  const [searchtext,setSearchText]=useState("")

  useEffect(() => {
    DataFetch();
  }, []);

  const DataFetch = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.0035068&lng=77.5890953&collection=80451&tags=&sortBy=&filters=&type=rcv2&offset=0&page_type=null"
    );
    const json = await data.json();

    console.log(json?.data?.cards);
    setList(json?.data?.cards || []);
    setFilterRestuarent(json?.data?.cards || [])
  };
 



  

  const filterTop = () => {
    const filtered = list.filter(
      (rest) => rest?.card?.card?.info?.avgRating > 4
    );
    setList(filtered);

  };


//conditional redering
//   if(list.length===0){
//      return  <Shimmer/>
//   }

  return list.length===0? <Shimmer/>: (
    <div className="body">
      <div className="m-4 p-2 flex">
        <div className=" flex">
            <input type="text" className=" border-2 border-solid border-black" value={searchtext} onChange={(e)=>{
                setSearchText(e.target.value)
            }}/>

            <button className="mx-4 bg-green-400 p-4 rounded-xl"
            onClick={()=>{
                //fleter the cards and update
                const filterres=list.filter((res)=>res?.card?.card?.info?.name?.toLowerCase().includes(searchtext))
                setFilterRestuarent(filterres)
                //searchText
            }}
            >search</button>
        </div>
        <button className="mx-6 bg-amber-300 p-4 rounded-2xl" onClick={filterTop}>
          Filter Top Rating Restaurants
        </button>
      </div>

      <div className="flex flex-wrap">
        {filterRestuarent.map((restaurant, index) => (
         <Link to="/resturent/:id"
         key={restaurant?.card?.card?.info?.id || index}
         > <RestaurentCard
            key={restaurant?.card?.card?.info?.id || index}
            resdata={restaurant?.card?.card?.info}
          /></Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
