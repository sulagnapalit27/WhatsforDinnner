# WhatsforDinnner# 🍽️ What's for Dinner – Recipe Fusion Engine

![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Tech](https://img.shields.io/badge/Built%20With-React%20%2B%20TypeScript-61dafb.svg)

---

## 📖 Overview
**What's for Dinner** is a single-page web application that helps users discover **fusion recipes** by combining a chosen **recipe category** (e.g., Chicken, Seafood, Vegetarian) with a **global cuisine** (e.g., Italian, Mexican, Thai).  

Using **TheMealDB API**, it finds and displays recipes that belong to both selections.  
Users can also enter available ingredients to generate recipes instantly — turning everyday ingredients into global fusion experiences. 🌍✨

---

## 🎯 Purpose
To make meal selection fun, diverse, and personalized — helping users explore creative global flavors and discover new fusion dishes effortlessly.

---

## ⚙️ Features

### 🧭 Dual Selection (Category + Cuisine)
- Two dropdowns for selecting **Recipe Category** and **Cuisine/Area**.  
- Fetches data from both endpoints and finds intersection recipes by `idMeal`.

### 🍳 Ingredient-Based Recipe Generator *(New Feature!)*
- Users can input ingredients (e.g., “chicken, garlic, onion”) and get recipes using:  
  `https://www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`  
- Helps users cook with what’s already in their kitchen.

### 🍽️ Flavor Pairing Visualizer
- Displays which cuisines pair best with the selected ingredient category using color-coded visual charts.

### ❤️ Save & Share Favorites
- Save favorite fusion recipes in **LocalStorage**.  
- Share recipe links or screenshots directly with friends.

### 🎯 Fusion Difficulty Meter
- Shows **difficulty levels** or **estimated cook time** for each recipe card (Easy / Medium / Hard).

### 🌍 Cultural Story Cards
- Displays short cultural facts about each cuisine, adding fun and learning to the experience.

---

## 🧠 How It Works
1. User selects a **Category + Cuisine** or inputs **Ingredients**.  
2. Data is fetched using `Promise.all()` from TheMealDB API.  
3. Recipes are compared by `idMeal` to find intersections.  
4. Results are displayed in a responsive grid.  
5. Additional features (save, share, visualize) enhance the experience.

---

## 🧰 Tech Stack
| Category | Technology |
|-----------|-------------|
| **Frontend** | React.js + TypeScript |
| **Styling** | CSS (Flexbox / Grid) |
| **API** | [TheMealDB Public API](https://www.themealdb.com/api.php) |
| **Data Handling** | Promise.all(), Set/Map for intersections |
| **Storage** | LocalStorage |
| **Performance** | Lazy loading, modular structure |

---

## 🧩 Folder Structure

```bash
📦 whats-for-dinner
├── 📁 public
│   ├── index.html
│   └── favicon.ico
│
├── 📁 src
│   ├── 📁 components
│   │   ├── CategorySelector.tsx
│   │   ├── CuisineSelector.tsx
│   │   ├── IngredientInput.tsx
│   │   ├── RecipeCard.tsx
│   │   ├── FlavorVisualizer.tsx
│   │   ├── DifficultyMeter.tsx
│   │   ├── StoryCard.tsx
│   │   └── SavedRecipes.tsx
│   │
│   ├── 📁 pages
│   │   └── Home.tsx
│   │
│   ├── 📁 utils
│   │   ├── api.ts
│   │   ├── helpers.ts
│   │   └── constants.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── types.d.ts
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
