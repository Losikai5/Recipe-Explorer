import React from "react";
import { Link } from "react-router-dom";
import { useRecipes } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Favorites = () => {
  const { favorites } = useRecipes();

  if (favorites.length === 0) {
    return (
      <div>
        <p>No favorites yet.</p>
        <Link to="/">Browse Recipes</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>My Favorites</h1>
      <div>
        {favorites.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Favorites;