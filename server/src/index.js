import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDb } from "./lib/db.js";
import authRouter from "./routes/auth.js";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000", credentials: true }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "nestify-api" });
});

app.use("/api/auth", authRouter);

const port = process.env.PORT || 5000;

connectDb()
  .then(() => {
    app.listen(port, () => console.log(`API listening on port ${port}`));
  })
  .catch((err) => {
    console.error("DB connection failed", err);
    process.exit(1);
  });


