import express from "express";
import {
  createJawaban,
  getJawaban,
} from "../controllers/jawaban.controller.js";

const router = express.Router();

router.post("/", createJawaban); // simpan jawaban
router.get("/", getJawaban); // ambil semua jawaban

export default router;
