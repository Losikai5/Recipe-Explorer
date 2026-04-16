import React from "react";
import { useRecipes } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

const Home = () => {
  const {
    filteredRecipes,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    categories,
  } = useRecipes();


  if (error) return <p>{error}</p>;

  if (loading) return <p>Loading recipes...</p>;

  if (filteredRecipes.length === 0) return <p>No recipes found.</p>;


  return (
    <div>
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div>
        {filteredRecipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};
export default Home;
