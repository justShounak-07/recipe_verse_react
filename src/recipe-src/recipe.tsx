import { useFav } from "../FavContext";
import type { Meal } from "../types";

// 1. Define the props structure

type RecipeProps = {
  meal: Meal;
};

// 2. Receive props as ONE object
const Recipe = ({ meal }: RecipeProps) => {
  // 3. Access Context
  const { favorites, toggleFavourite } = useFav();

  const isFav = favorites.includes(meal.idMeal);

  return (
    <div>
      <div className="card flex h-80 flex-col items-center overflow-scroll rounded-xl border-[5px] bg-green-800/90 p-4 text-amber-100 duration-500 hover:scale-[1.07] hover:border-green-700 hover:bg-amber-400 hover:text-green-700 sm:p-7.5">
        <div className="title text-2xl font-extrabold">{meal.strMeal}</div>

        <div className="description mt-auto">{meal.strCategory}</div>

        <div>
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="h-32 w-50 rounded-lg object-cover sm:w-48"
          />
        </div>

        <button
          className="mt-1 rounded-xl border-2 bg-green-200 p-1.5 text-black hover:bg-green-800/85"
          onClick={() => toggleFavourite(meal.idMeal)}
        >
          {isFav ? "Favourited" : "Not Favourite"}
        </button>

        <div className="recipe mt-auto">{meal.strInstructions}</div>
      </div>
    </div>
  );
};

export default Recipe;
