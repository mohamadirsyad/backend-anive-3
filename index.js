import express from "express";
import cors from "cors";
import jawabanRoutes from "./routes/jawaban.route.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// CORS FIX EXPRESS 5
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }

  next();
});

app.use(express.json());

app.use("/api/jawaban", jawabanRoutes);

app.get("/", (req, res) => {
  res.send("API Anniversary 3 is running 💖");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log("Server berjalan di port " + PORT));
