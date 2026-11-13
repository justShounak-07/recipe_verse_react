// creating 3 types of objects 1. Meal; 2. MealsResponse; 3.FavContext Type
export type Meal = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
};
export type MealsResponse = {
  meals: Meal[] | null;
};
export type FavContextType = {
  favorites: string[];
  toggleFavourite: (id: string) => void;
};
