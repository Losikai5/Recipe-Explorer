[{
  id: 1,
  title: "Spaghetti Carbonara",
  image: "https://...",       // grab any food image URL from unsplash.com
  rating: 4.8,
  category: "Italian",
  prepTime: "30 min",
  difficulty: "Easy",         // Easy / Medium / Hard
  description: "A short description here...",
},{
    id: 2,
    title: "Chicken Tikka Masala",
    image: "https://...",       // grab any food image URL from unsplash.com
    rating: 4.5,
    category: "Indian",
    prepTime: "45 min",
    difficulty: "Medium",
    description: "A short description here...",

},{
    id: 3,
    title: "Sushi Platter",
    image: "https://...",       // grab any food image URL from unsplash.com
    rating: 4.7,
    category: "Japanese",
    prepTime: "60 min",
    difficulty: "Hard",
    description: "A short description here...",
},{
    id: 4,
    title: "Beef Tacos",
    image: "https://...",       // grab any food image URL from unsplash.com
    rating: 4.6,
    category: "Mexican",
    prepTime: "25 min",
    difficulty: "Easy",
    description: "A short description here...",
},{
    id: 5,
    title: "Pad Thai",
    image: "https://...",       // grab any food image URL from unsplash.com
    rating: 4.9,
    category: "Thai",
    prepTime: "30 min",
    difficulty: "Medium",
    description: "A short description here...",
}]

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const getRecipes = async () => {
  await delay(600);
  return recipes;
};

export const getRecipeById = async (id) => {
  await delay(300);
  return recipes.find((r) => r.id === Number(id));
};

export const getCategories = () => {
  return ["All", ...new Set(recipes.map((r) => r.category))];
};