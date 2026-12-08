// this will have the favourite toggle of the page from the APP.jsx
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react"; //what childern contain
import type { FavContextType } from "./types"; //define str. of context

// created an context as an empty container
const FavContext = createContext<FavContextType | null>(null);
type Props = {
  children: ReactNode;
};

//creating a custom component FavProvider
export function FavProvider({ children }: Props) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const toggleFavourite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  };

  const contextValue: FavContextType = {
    favorites,
    toggleFavourite,
  };

  return (
    <FavContext.Provider value={contextValue}>{children}</FavContext.Provider>
  );
}

// monving the favorite logic from App.jsx

// shifting toggle logic from App.jsx
// TOGGLE FAVOURITE--

// creating an object for allowing accesssing them to the other elements.

// allowing other components to access it.
export function useFav(): FavContextType {
  const context = useContext(FavContext);
  if (context === null) {
    throw new Error("useFav must be used inside <FavProvider>");
  }
  return context;
}
