import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useRecipes } from "../context/RecipeContext";

const NavBar = () => {
  const { favorites } = useRecipes();
  const location = useLocation();

  return (
    <nav>
      <Link to="/">🍳 RecipeExplorer</Link>

      <div>
        <Link to="/">Home</Link>
        <Link to="/favorites">
          Favorites {favorites.length > 0 && <span>{favorites.length}</span>}
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;