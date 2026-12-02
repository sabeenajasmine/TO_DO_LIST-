
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());

app.use("/api/tasks", taskRoutes);


app.get("/", (req, res) => {
  res.send("To-Do List API is Running Successfully!");
});


const PORT = process.env.PORT || 5000;

const startServer = async () => {
  console.log("Connecting to MongoDB...");
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
};

startServer();
