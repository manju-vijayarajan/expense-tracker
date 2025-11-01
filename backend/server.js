import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import transactionsRouter from "./routes/transactions.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/expense_tracker";
await connectDB(MONGO_URI);

// routes
app.use("/api/transactions", transactionsRouter);

// basic health route
app.get("/", (req, res) => res.send("Expense Tracker API running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
