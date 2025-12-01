import express from "express";
import cors from "cors";
import jawabanRoutes from "./routes/jawaban.route.js";
import dotenv from "dotenv";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "https://anive-3.vercel.app", "*"],
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
  })
);

// FIX PRE-FLIGHT (OPTIONS)
app.options("*", cors());

app.use(express.json());
dotenv.config();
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
