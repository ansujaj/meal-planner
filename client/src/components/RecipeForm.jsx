import { useState } from "react";

export default function RecipeForm({ onSave }) {
  const [form, setForm] = useState({
    name: "",
    ingredients: "",
    instructions: "",
    servings: 2,
    prepTime: 15,
    category: "dinner",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      ingredients: form.ingredients.split(",").map((s) => s.trim()).filter(Boolean),
      servings: Number(form.servings),
      prepTime: Number(form.prepTime),
    };

    const res = await fetch("/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) onSave?.();
  };

  return (
    <form className="card recipe-form" onSubmit={handleSubmit}>
      <h2>Add New Recipe</h2>

      <label htmlFor="name">Recipe Name</label>
      <input id="name" name="name" value={form.name} onChange={handleChange} required />

      <label htmlFor="category">Category</label>
      <select id="category" name="category" value={form.category} onChange={handleChange}>
        <option value="breakfast">Breakfast</option>
        <option value="lunch">Lunch</option>
        <option value="dinner">Dinner</option>
      </select>

      <div className="form-row">
        <div>
          <label htmlFor="servings">Servings</label>
          <input id="servings" name="servings" type="number" min="1" value={form.servings} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="prepTime">Prep Time (min)</label>
          <input id="prepTime" name="prepTime" type="number" min="0" value={form.prepTime} onChange={handleChange} />
        </div>
      </div>

      <label htmlFor="ingredients">Ingredients (comma-separated)</label>
      <textarea
        id="ingredients"
        name="ingredients"
        value={form.ingredients}
        onChange={handleChange}
        placeholder="chicken breast, olive oil, garlic..."
        required
      />

      <label htmlFor="instructions">Instructions</label>
      <textarea
        id="instructions"
        name="instructions"
        value={form.instructions}
        onChange={handleChange}
        placeholder="Describe the steps to prepare this recipe..."
        required
      />

      <button type="submit" className="btn-primary" style={{ marginTop: 16 }}>
        Save Recipe
      </button>
    </form>
  );
}
