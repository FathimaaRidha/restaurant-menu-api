import express from "express";

const app = express();
const PORT = 3000;

// Serve frontend files
app.use(express.static("public"));

// MENU DATA
const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Main Course",
    price: 350,
    isVegetarian: true,
    description: "Classic pizza with tomato sauce & mozzarella"
  },
  {
    id: 2,
    name: "Paneer Tikka",
    category: "Starter",
    price: 260,
    isVegetarian: true,
    description: "Grilled paneer with spices"
  },
  {
    id: 3,
    name: "Chicken Biryani",
    category: "Main Course",
    price: 420,
    isVegetarian: false,
    description: "Aromatic basmati rice with chicken"
  },
  {
    id: 4,
    name: "Brownie with Ice Cream",
    category: "Dessert",
    price: 180,
    isVegetarian: true,
    description: "Warm chocolate brownie & vanilla ice cream"
  },
  {
    id: 5,
    name: "Cold Coffee",
    category: "Beverage",
    price: 120,
    isVegetarian: true,
    description: "Iced coffee with whipped cream"
  },
  {
    id: 6,
    name: "Grilled Chicken",
    category: "Starter",
    price: 300,
    isVegetarian: false,
    description: "Juicy grilled chicken"
  }
];

// ENDPOINT 1 — ALL MENU
app.get("/menu", (req, res) => {
  res.json(menu);
});

// ENDPOINT 2 — VEGETARIAN ONLY
app.get("/menu/vegetarian", (req, res) => {
  res.json(menu.filter(item => item.isVegetarian));
});

// ENDPOINT 3 — CATEGORY COUNT
app.get("/menu/categories", (req, res) => {
  const categories = menu.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = 0;
    }
    acc[item.category]++;
    return acc;
  }, {});

  const formatted = Object.entries(categories).map(([name, itemCount]) => ({
    name,
    itemCount
  }));

  res.json({ categories: formatted });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
