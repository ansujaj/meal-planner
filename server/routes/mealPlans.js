import { Router } from "express";
import { readDb, writeDb } from "../utils/db.js";

const router = Router();

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEALS = ["breakfast", "lunch", "dinner","dessert"];

// GET all meal plans
router.get("/", (_req, res) => {
  const { mealPlans } = readDb();
  res.json(mealPlans);
});

// GET meal plan by week
router.get("/:week", (req, res) => {
  const { mealPlans } = readDb();
  const plan = mealPlans.find((p) => p.week === req.params.week);
  if (!plan) return res.status(404).json({ error: "Meal plan not found" });
  res.json(plan);
});

// POST create or update a meal plan for a week
router.post("/", (req, res) => {
  const db = readDb();
  const { week, meals } = req.body;

  if (!week) {
    return res.status(400).json({ error: "week is required (YYYY-MM-DD of Monday)" });
  }

  const existingIdx = db.mealPlans.findIndex((p) => p.week === week);

  const emptyMeals = {};
  for (const day of DAYS) {
    emptyMeals[day] = {};
    for (const meal of MEALS) {
      emptyMeals[day][meal] = null;
    }
  }

  if (existingIdx >= 0) {
    db.mealPlans[existingIdx].meals = meals || db.mealPlans[existingIdx].meals;
    writeDb(db);
    return res.json(db.mealPlans[existingIdx]);
  }

  const newPlan = {
    id: db.mealPlans.length ? Math.max(...db.mealPlans.map((p) => p.id)) + 1 : 1,
    week,
    meals: meals || emptyMeals,
  };

  db.mealPlans.push(newPlan);
  writeDb(db);
  res.status(201).json(newPlan);
});

// PATCH assign a recipe to a meal slot
router.patch("/:week", (req, res) => {
  const db = readDb();
  const { day, meal, recipeId } = req.body;

  if (!day || !meal) {
    return res.status(400).json({ error: "day and meal are required" });
  }
  if (!DAYS.includes(day)) {
    return res.status(400).json({ error: `day must be one of: ${DAYS.join(", ")}` });
  }
  if (!MEALS.includes(meal)) {
    return res.status(400).json({ error: `meal must be one of: ${MEALS.join(", ")}` });
  }

  let plan = db.mealPlans.find((p) => p.week === req.params.week);
  if (!plan) {
    const emptyMeals = {};
    for (const d of DAYS) {
      emptyMeals[d] = {};
      for (const m of MEALS) {
        emptyMeals[d][m] = null;
      }
    }
    plan = {
      id: db.mealPlans.length ? Math.max(...db.mealPlans.map((p) => p.id)) + 1 : 1,
      week: req.params.week,
      meals: emptyMeals,
    };
    db.mealPlans.push(plan);
  }

  plan.meals[day][meal] = recipeId ?? null;
  writeDb(db);
  res.json(plan);
});

export default router;
