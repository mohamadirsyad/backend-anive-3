import express from "express";
import cors from "cors";
import jawabanRoutes from "./routes/jawaban.route.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// GLOBAL CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

app.use(express.json());

// ROUTES
app.use("/api/jawaban", jawabanRoutes);

// HOME
app.get("/", (req, res) => {
  res.send("API Anniversary 3 is running 💖");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log("Server berjalan di port " + PORT);
});
