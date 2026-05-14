import { useEffect, useState } from "react";

export default function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch("/api/recipes")
      .then((r) => r.json())
      .then(setRecipes);
  }, []);

  const deleteRecipe = async (id) => {
    await fetch(`/api/recipes/${id}`, { method: "DELETE" });
    setRecipes((prev) => prev.filter((r) => r.id !== id));
  };

  if (!recipes.length) {
    return <div className="empty-state">No recipes yet. Add one to get started!</div>;
  }

  return (
    <div className="recipe-grid">
      {recipes.map((recipe) => (
        <div key={recipe.id} className="card recipe-card">
          <h3>{recipe.name}</h3>
          <div className="recipe-meta">
            {recipe.category} · {recipe.prepTime} min · {recipe.servings} servings
          </div>
          <ul>
            {recipe.ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
          <p>{recipe.instructions}</p>
          <div className="recipe-actions">
            <button className="btn-danger" onClick={() => deleteRecipe(recipe.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
