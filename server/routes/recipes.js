import { Router } from "express";
import { readDb, writeDb } from "../utils/db.js";

const router = Router();

// GET all recipes
router.get("/", (_req, res) => {
  const { recipes } = readDb();
  res.json(recipes);
});

// GET single recipe
router.get("/:id", (req, res) => {
  const { recipes } = readDb();
  const recipe = recipes.find((r) => r.id === Number(req.params.id));
  if (!recipe) return res.status(404).json({ error: "Recipe not found" });
  res.json(recipe);
});

// POST new recipe
router.post("/", (req, res) => {
  const db = readDb();
  const { name, ingredients, instructions, servings, prepTime, category } = req.body;

  if (!name || !ingredients || !instructions) {
    return res.status(400).json({ error: "name, ingredients, and instructions are required" });
  }

  const newRecipe = {
    id: db.recipes.length ? Math.max(...db.recipes.map((r) => r.id)) + 1 : 1,
    name,
    ingredients: ingredients || [],
    instructions,
    servings: servings || 1,
    prepTime: prepTime || 0,
    category: category || "dinner",
  };

  db.recipes.push(newRecipe);
  writeDb(db);
  res.status(201).json(newRecipe);
});

// PUT update recipe
router.put("/:id", (req, res) => {
  const db = readDb();
  const idx = db.recipes.findIndex((r) => r.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Recipe not found" });

  db.recipes[idx] = { ...db.recipes[idx], ...req.body, id: db.recipes[idx].id };
  writeDb(db);
  res.json(db.recipes[idx]);
});

// DELETE recipe
router.delete("/:id", (req, res) => {
  const db = readDb();
  const idx = db.recipes.findIndex((r) => r.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Recipe not found" });

  db.recipes.splice(idx, 1);
  writeDb(db);
  res.status(204).end();
});

export default router;
