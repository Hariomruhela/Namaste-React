import { cardLogo } from "../utils/constants";

const RestaurentCard = ({ resdata }) => {
  if (!resdata) return null; // return nothing if undefined

  const { name, cuisines, avgRating, costForTwoMessage, sla, cloudinaryImageId } = resdata;

  return (
  

  
    <div className=" w-[250px] h-[400px] m-2 p-2 bg-[#f0f0f0]" >
      <img
        className="w-[240] h-[200px]"
        src={
          cloudinaryImageId
            ? `https://media-assets.swiggy.com/swiggy/image/upload/${cloudinaryImageId}`
            : cardLogo
        }
        alt={name}
      />

      <h3 className="mt-4 text-xl">{name}</h3>
      <h4>{cuisines?.join(", ")}</h4>
      <h4>⭐ {avgRating}</h4>
      <h4>{costForTwoMessage || "₹200 FOR TWO"}</h4>
      <h4>{sla?.deliveryTime} minutes</h4>
    </div>
    
  );
};

export default RestaurentCard;
