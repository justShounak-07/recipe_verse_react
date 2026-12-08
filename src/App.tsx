import { useState } from "react";
import Recipe from "./recipe-src/recipe";
import Favourites from "./recipe-src/Favourites";
import useFetch from "./components/useFetch";
import type { MealsResponse } from "./types";

const App = () => {
  const [recipe, setRecipe] = useState(""); //input of the recipe
  const [query, setQuery] = useState(""); //query search of the recipe.

  //   API CALL
  const { data, error, loading } = useFetch<MealsResponse>(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`,
    // encode URL component allows to use Space-search as a part of URL. as %
  );

  const recipes = data?.meals ?? [];

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setQuery(recipe.trim());
    setRecipe("");
  }
  return (
    <div
      className="bg-amber-50
       m-0"
    >
      <div className=" sticky top-10 z-10">
        {/* creating search filter */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center gap-3 min-h-12.5  px-2 py-2  w-full sm:w-auto border-double mx-6 mt-5 rounded-xl border bg-white
            border-gray-200    shadow-md"
        >
          <label className="whitespace-nowrap"> Enter Recipe name: </label>

          <input
            type="text"
            id="query"
            placeholder="(ex- Chicken, Lasagna) "
            onChange={(e) => setRecipe(e.target.value)}
            value={recipe}
            className="min-h-5 w-full sm:w-50 border-2 border-gray-300 px-2"
          />
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 font-medium
            "
          >
            Search
          </button>
          {/* counting the favourite count */}
          <div className="flex items-center gap-1.5 rounded-full border-2 border-amber-400 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800">
            <Favourites />
          </div>
        </form>
      </div>
      {/* loading state & error state */}
      {loading && <p> RECIPE COOKING...</p>}

      {/* //error message */}
      {error && <p>{error}</p>}
      {/* no recipe found */}
      {!loading && !error && data && !data.meals?.length && (
        <p className="text-2xl p-10">No recipes found. Search another Recipe</p>
      )}
      {/* displaying the list */}
      <div className="grid auto-rows-auto grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1em] p-[1em] ">
        {/* here for mobile first Approach sm: tablet; lg:desktop; */}
        {!loading &&
          recipes.map((meal) => <Recipe key={meal.idMeal} meal={meal} />)}
        {/* for rendering list- uses keys to identify individual elements when a list changes. */}
      </div>
    </div>
  );
};

export default App;
