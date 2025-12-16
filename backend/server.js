import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "../backend/routes/authRoutes.js";
dotenv.config();

connectDB();
const app = express();

app.use(express.json());

const port = process.env.PORT || 5000;

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send({ message: "Backend!" });
});

app.listen(port, () => {
  console.log(`Server is Running Successfully on port: ${port}`);
});
