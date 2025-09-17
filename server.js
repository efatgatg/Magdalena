const express = require("express");
const app = express();
const PORT = 3000;

// Importăm rutele pentru produse
const productRoutes = require("./routes/products");

// Folosim ruta /products pentru toate endpoint-urile din products.js
app.use("/products", productRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server pornit pe http://localhost:${PORT}`);
});
