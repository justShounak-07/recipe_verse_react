import { useFav } from "../FavContext";

// 1. Define the props structure
type RecipeProps = {
  id: string;
  title: string;
  description: string;
  recipe: string;
  image: string;
};

// 2. Receive props as ONE object
const Recipe = ({ id, title, description, recipe, image }: RecipeProps) => {
  // 3. Access Context
  const { favorites, toggleFavourite } = useFav();

  const isFav = favorites.includes(id);

  return (
    <div>
      <div className="card hover:border-greeen-300 flex h-80 flex-col items-center overflow-scroll rounded-xl border-[5px] bg-green-800/90 p-4 text-amber-100 duration-500 hover:scale-107 hover:border-green-700 hover:bg-amber-400 hover:text-green-700 sm:p-7.5">
        <div className="title text-2xl font-extrabold">{title}</div>

        <div className="description mt-auto">{description}</div>

        <div>
          <img
            src={image}
            alt={title}
            className="h-32 w-50 rounded-lg object-cover sm:w-48"
          />
        </div>

        <button
          className="mt-1 rounded-xl border-2 bg-green-200 p-1.5 text-black hover:bg-green-800/85"
          onClick={() => toggleFavourite(id)}
        >
          {isFav ? "Favourited" : "Not Favourite"}
        </button>

        <div className="recipe mt-auto">{recipe}</div>
      </div>
    </div>
  );
};

export default Recipe;
