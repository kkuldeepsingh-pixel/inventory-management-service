import express from "express";
import productRoutes from "./api/v1/routes/productRoutes";

const app = express();

app.use(express.json());
app.use("/api/v1/products", productRoutes);

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
});

export default app;