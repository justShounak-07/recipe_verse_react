import React, { useContext } from "react";
import { useFav } from "../FavContext";

const Favourites = () => {
  const { favorites } = useFav();
  return (
    <>
      <div>FAVORITE RECIPES : {favorites.length} </div>
    </>
  );
};

export default Favourites;
