import express from "express";
import cors from "cors";
import jawabanRoutes from "./routes/jawaban.route.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// FIX CORS GLOBAL
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// FIX PRE-FLIGHT
app.options("*", cors());

app.use(express.json());

// ROUTES
app.use("/api/jawaban", jawabanRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
  res.send("API Anniversary 3 is running 💖");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Server berjalan di port " + PORT);
});
