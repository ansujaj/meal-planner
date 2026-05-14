import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import MealPlanner from "./components/MealPlanner.jsx";
import RecipeList from "./components/RecipeList.jsx";
import RecipeForm from "./components/RecipeForm.jsx";
import GroceryList from "./components/GroceryList.jsx";
import "./App.css";

export default function App() {
  const [view, setView] = useState("planner");
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey((k) => k + 1);

  return (
    <div className="app">
      <Navbar view={view} setView={setView} />
      <main className="main">
        {view === "planner" && <MealPlanner key={refreshKey} onUpdate={refresh} />}
        {view === "recipes" && <RecipeList key={refreshKey} />}
        {view === "add-recipe" && <RecipeForm onSave={() => { refresh(); setView("recipes"); }} />}
        {view === "grocery" && <GroceryList key={refreshKey} />}
      </main>
    </div>
  );
}
