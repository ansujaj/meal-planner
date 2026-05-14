export default function Navbar({ view, setView }) {
  return (
    <nav className="navbar">
      <h1>🍽️ Meal Planner</h1>
      <button className={view === "planner" ? "active" : ""} onClick={() => setView("planner")}>
        Weekly Plan
      </button>
      <button className={view === "recipes" ? "active" : ""} onClick={() => setView("recipes")}>
        Recipes
      </button>
      <button className={view === "add-recipe" ? "active" : ""} onClick={() => setView("add-recipe")}>
        Add Recipe
      </button>
      <button className={view === "grocery" ? "active" : ""} onClick={() => setView("grocery")}>
        Grocery List
      </button>
    </nav>
  );
}
