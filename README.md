# Meal Planner

A full-stack meal-planning web app built with **React** (Vite) and **Node.js** (Express).

## Features

- **Weekly Meal Planner** — assign recipes to breakfast, lunch, and dinner for each day of the week
- **Recipe Management** — add, view, and delete recipes with ingredients and instructions
- **Grocery List Generator** — auto-generate a deduplicated shopping list from your weekly meal plan

## Getting Started

### Install dependencies

```bash
npm run install:all
```

### Run in development

Starts both the API server (port 3001) and the React dev server (port 5173):

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

### Run individually

```bash
npm run server   # API only (port 3001)
npm run client   # React only (port 5173)
```

## Project Structure

```
meal-planner/
├── client/                 # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── GroceryList.jsx
│       │   ├── MealPlanner.jsx
│       │   ├── Navbar.jsx
│       │   ├── RecipeForm.jsx
│       │   └── RecipeList.jsx
│       ├── App.jsx
│       └── main.jsx
├── server/                 # Node.js backend (Express)
│   ├── data/db.json        # JSON file-based storage
│   ├── routes/
│   │   ├── groceryList.js
│   │   ├── mealPlans.js
│   │   └── recipes.js
│   ├── utils/db.js
│   └── index.js
└── package.json
```

## API Endpoints

| Method | Endpoint                  | Description                         |
| ------ | ------------------------- | ----------------------------------- |
| GET    | `/api/recipes`            | List all recipes                    |
| POST   | `/api/recipes`            | Create a recipe                     |
| PUT    | `/api/recipes/:id`        | Update a recipe                     |
| DELETE | `/api/recipes/:id`        | Delete a recipe                     |
| GET    | `/api/meal-plans`         | List all meal plans                 |
| GET    | `/api/meal-plans/:week`   | Get meal plan for a week            |
| POST   | `/api/meal-plans`         | Create a meal plan                  |
| PATCH  | `/api/meal-plans/:week`   | Assign a recipe to a meal slot      |
| GET    | `/api/grocery-list/:week` | Generate grocery list for a week    |


#Run these in a new terminal to force-kill the processes on those ports:
# Kill the API server (port 3001)
Get-Process -Id (Get-NetTCPConnection -LocalPort 3001).OwningProcess | Stop-Process -Force

# Kill the React dev server (port 5173)
Get-Process -Id (Get-NetTCPConnection -LocalPort 5173).OwningProcess | Stop-Process -Force

#If you also want to kill any lingering node processes:
#Stop-Process -Name node -Force