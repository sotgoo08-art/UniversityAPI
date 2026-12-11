const express = require("express");
const OpenAI = require("openai");
const router = express.Router();

router.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;
    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({ message: "Асуултаа оруулна уу" });
    }
    if (question.length > 2000) {
      return res.status(400).json({ message: "Асуулт хэт урт байна" });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      instructions: "Та их сургуулийн сургалтын системийн туслах. Мэдэхгүй мэдээллийг зохиож хэлэхгүй.",
      input: question,
      max_output_tokens: 500
    });
    return res.json({ answer: response.output_text, usage: response.usage });
  } catch (error) {
    console.error("AI request failed:", error.message);
    return res.status(500).json({ message: "AI үйлчилгээнд хүсэлт боловсруулахад алдаа гарлаа" });
  }
});

module.exports = router;
