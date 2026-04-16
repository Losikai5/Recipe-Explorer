import React, { createContext, useContext, useState, useEffect } from "react";
import { getRecipes, getCategories } from "../services/recipeService";

const RecipeContext = createContext();

export const useRecipes = () => useContext(RecipeContext);

export const RecipeProvider = ({ children }) => {
  // your state and logic goes here

  return (
    <RecipeContext.Provider value={{}}>
      {children}
    </RecipeContext.Provider>
  );
};

const [recipes, setRecipes] = useState([]);
const [favorites, setFavorites] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("recipeFavorites")) || [];
  } catch {
    return [];
  }
});
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const categories = getCategories();

useEffect(() => {
  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const data = await getRecipes();
      setRecipes(data);
    } catch (err) {
      setError("Failed to load recipes.");
    } finally {
      setLoading(false);
    }
  };
  fetchRecipes();
}, []);

useEffect(() => {
  localStorage.setItem("recipeFavorites", JSON.stringify(favorites));
}, [favorites]);

const toggleFavorite = (recipe) => {
  setFavorites((prev) =>
    prev.find((f) => f.id === recipe.id)
      ? prev.filter((f) => f.id !== recipe.id)
      : [...prev, recipe]
  );
};

const isFavorite = (id) => favorites.some((f) => f.id === id);


const filteredRecipes = recipes.filter((r) => {
  const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase());
  const matchesCategory = category === "All" || r.category === category;
  return matchesSearch && matchesCategory;
});

<RecipeContext.Provider value={{
  filteredRecipes,
  favorites,
  loading,
  error,
  search,
  setSearch,
  category,
  setCategory,
  categories,
  toggleFavorite,
  isFavorite,
}}>
  {children}
</RecipeContext.Provider>

