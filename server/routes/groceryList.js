import { Router } from "express";
import { readDb } from "../utils/db.js";

const router = Router();

// GET grocery list for a given week
router.get("/:week", (req, res) => {
  const db = readDb();
  const plan = db.mealPlans.find((p) => p.week === req.params.week);

  if (!plan) return res.status(404).json({ error: "Meal plan not found for this week" });

  const recipeIds = new Set();
  for (const day of Object.values(plan.meals)) {
    for (const recipeId of Object.values(day)) {
      if (recipeId) recipeIds.add(recipeId);
    }
  }

  const ingredients = [];
  for (const id of recipeIds) {
    const recipe = db.recipes.find((r) => r.id === id);
    if (recipe) {
      ingredients.push(...recipe.ingredients);
    }
  }

  // Deduplicate and sort
  const unique = [...new Set(ingredients)].sort();
  res.json({ week: req.params.week, items: unique });
});

export default router;
