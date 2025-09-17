const express = require("express");
const router = express.Router();

// Lista statică (10 produse)
const products = [
  { id: 1, name: "Laptop", price: 1000 },
  { id: 2, name: "Telefon", price: 500 },
  { id: 3, name: "Căști", price: 100 },
  { id: 4, name: "Monitor", price: 300 },
  { id: 5, name: "Tastatură", price: 50 },
  { id: 6, name: "Mouse", price: 40 },
  { id: 7, name: "Tabletă", price: 600 },
  { id: 8, name: "Router", price: 80 },
  { id: 9, name: "Imprimantă", price: 200 },
  { id: 10, name: "Smartwatch", price: 250 }
];

// -------------------- Nivel 5 --------------------
// GET /products/list → returnează toate produsele
router.get("/list", (req, res) => {
  res.json(products);
});

// -------------------- Nivel 6 --------------------
// GET /products/details/:id → returnează produs după id
router.get("/details/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ error: "Produsul nu a fost găsit!" });
  }

  res.json(product);
});

module.exports = router;
