import React from "react";
import { useRecipes } from "../context/RecipeContext";

const RecipeCard = ({ recipe }) => {
  const { toggleFavorite, isFavorite } = useRecipes();
  const favorited = isFavorite(recipe.id);

  return (
    <div>
      <img src={recipe.image} alt={recipe.title} />
      
      <button onClick={() => toggleFavorite(recipe)}>
        {favorited ? "❤️" : "🤍"}
      </button>

      <span>{recipe.category}</span>
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>

      <div>
        <span>⏱ {recipe.prepTime}</span>
        <span>● {recipe.difficulty}</span>
        <span>⭐ {recipe.rating}</span>
      </div>
    </div>
  );
};

export default RecipeCard;