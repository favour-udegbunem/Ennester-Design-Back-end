import express from "express";
import cors from "cors";
// import dotenv from "dotenv";
import catalogRoutes from "./src/routes/catalogRoutes.js";
import dashboardRoutes from "./src/routes/dashboardRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());
// dotenv.config();

// Routes
app.use("/api", catalogRoutes);
app.use("/api", dashboardRoutes);

const PORT = process.env.DB_PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});