import { useEffect, useState } from "react";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const MEALS = ["breakfast", "lunch", "dinner"];

function getMonday(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().slice(0, 10);
}

export default function MealPlanner({ onUpdate }) {
  
  const [week, setWeek] = useState(getMonday());
  const [plan, setPlan] = useState(null);
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    fetch("/api/recipes")
      .then((r) => r.json())
      .then(setRecipes);
  }, []);

  useEffect(() => {
    fetch(`/api/meal-plans/${week}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          setPlan(data);
        } else {
          // Create a new empty plan
          const emptyMeals = {};
          for (const day of DAYS) {
            emptyMeals[day] = {};
            for (const meal of MEALS) emptyMeals[day][meal] = null;
          }
          setPlan({ week, meals: emptyMeals });
        }
      });
  }, [week]);

  const assignMeal = async (day, meal, recipeId) => {
    const res = await fetch(`/api/meal-plans/${week}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ day, meal, recipeId: recipeId || null }),
    });
    const updated = await res.json();
    setPlan(updated);
    onUpdate?.();
  };

  if (!plan) return <p>Loading…</p>;

  return (
    <div>
      <div className="card" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <label htmlFor="week-picker" style={{ fontWeight: 600 }}>Week of:</label>
        <input
          id="week-picker"
          type="date"
          value={week}
          onChange={(e) => setWeek(getMonday(e.target.value))}
        />
      </div>
      <div className="planner-grid">
        {DAYS.map((day) => (
          <div key={day} className="card day-card">
            <h3>{day}</h3>
            {MEALS.map((meal) => (
              <div key={meal} className="meal-slot">
                <span className="meal-label">{meal}</span>
                <select
                  value={plan.meals[day]?.[meal] ?? ""}
                  onChange={(e) => assignMeal(day, meal, e.target.value ? Number(e.target.value) : null)}
                >
                  <option value="">— none —</option>
                  {recipes
                    .filter((r) => r.category === meal || !r.category)
                    .map((r) => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                </select>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
