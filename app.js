const express = require("express");
const productRouter = require("./routes/productRoutes");
const errorHandler = require("./middleware/errorHandler");
const notFound = require("./middleware/notFound");

const app = express();


// Parse incoming JSON request bodies
app.use(express.json());

// Simple request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});


app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Products API is running. Visit /api/products to get started.",
  });
});


app.use("/api/products", productRouter);


app.use(notFound);
app.use(errorHandler);

module.exports = app;
