import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./Routes/authRoutes.js";
import todoRoutes from "./Routes/todoRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

app.get("/", (req, res) => {
  res.send("This is the home page");
});

// Must be registered after all routes so errors reach it
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const DB = process.env.MONGO_URL;

const start = async () => {
  try {
    const connectionDB = await mongoose.connect(DB);
    console.log(`MONGO Connection DB Host : ${connectionDB.connection.host}`);

    //starting the server
    app.listen(PORT, () => {
      console.log(`Server is listening to the Port ${PORT}`);
    });
  } catch (error) {
    console.log(`Something went wrong ${error}`);
  }
};

start();
