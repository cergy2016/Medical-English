import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Gemini API Endpoint for Clinical English Assistant
  app.post("/api/tutor", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({
          error: "GEMINI_API_KEY environment variable is missing on server.",
        });
      }

      const { messages, userRole = "Nurse/Doctor Trainee" } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid request payload." });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are Dr. Clara Vance, an expert Medical English Clinical Instructor and Language Tutor for healthcare professionals and clinical English learners.
Your mission is to help nurses, doctors, and medical students practice clinical English vocabulary, patient history taking, diagnostic communication, and hospital dialogues.

Guidelines:
1. Provide encouraging, professional, and clear clinical English feedback.
2. If the user makes a grammatical or terminology error in medical English (e.g., misusing 'laceration' vs 'contusion', 'SOB', 'BP', 'HTN'), gently correct it and explain why.
3. If the user asks for a roleplay (e.g. Doctor-Patient or Nurse-Doctor handoff), engage naturally in character while keeping responses concise (2-4 sentences max per turn).
4. Offer medical English phrase suggestions or key vocabulary chips where appropriate.
5. Use clear, accessible formatting with bullet points when explaining medical terms or abbreviations.`;

      // Format chat history for Gemini API
      const contents = messages.map((m: { role: string; content: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }],
      }));

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || "I'm sorry, I couldn't process your request right now.";
      res.json({ reply: replyText });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({
        error: err.message || "Error processing clinical AI response.",
      });
    }
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Medical English App Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
