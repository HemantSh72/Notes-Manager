const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const notesRoutes = require("./routes/notes");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB
mongoose
  .connect("mongodb://localhost:27017/notesApp")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Routes
app.use("/api/notes", notesRoutes);

// ✅ DEBUG: HF token check
console.log(
  "HF API KEY STATUS:",
  process.env.HF_API_KEY ? "LOADED" : "MISSING"
);

// ✅ AI SUMMARIZE ROUTE — Hugging Face
app.post("/api/ai/summarize", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "No text provided" });
    }

    const hfToken = process.env.HF_API_KEY;

    const prompt = `
Explain the following topic clearly in 2-3 sentences for a Class 10 student:

${text}
`;

    const response = await fetch(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${hfToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 120,
            temperature: 0.5,
          },
        }),
      }
    );

    const data = await response.json();

    // 🔑 Correct parsing for text-generation models
    const result =
      Array.isArray(data) && data[0]?.generated_text
        ? data[0].generated_text.replace(prompt, "").trim()
        : null;

    res.json({
      result:
        result ||
        "summarizinggg!!!",
    });
  } catch (err) {
    console.error("HF ERROR:", err);
    res.status(500).json({ error: "AI processing failed" });
  }
});



// Start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
