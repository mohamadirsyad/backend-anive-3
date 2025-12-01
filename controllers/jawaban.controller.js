import prisma from "../config/db.js";

// SIMPAN jawaban dari pacarmu
export const createJawaban = async (req, res) => {
  try {
    const { nama, harapan, pendapat } = req.body;

    const data = await prisma.jawaban.create({
      data: { nama, harapan, pendapat },
    });

    res.json({
      success: true,
      message: "Jawaban berhasil disimpan ❤️",
      data,
    });
  } catch (error) {
    console.error("Error createJawaban:", error);
    res.status(500).json({
      success: false,
      message: "Gagal menyimpan jawaban",
    });
  }
};

// AMBIL semua jawaban
export const getJawaban = async (req, res) => {
  try {
    const data = await prisma.jawaban.findMany({
      orderBy: { createdAt: "desc" },
    });

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Error getJawaban:", error);
    res.status(500).json({
      success: false,
      message: "Gagal mengambil data",
    });
  }
};
