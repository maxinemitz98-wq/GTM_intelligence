import { Router } from "express";
import { generateBrief } from "../services/anthropic.js";

const router = Router();

router.post("/brief", async (req, res) => {
  const { firmName } = req.body;

  if (!firmName || typeof firmName !== "string" || !firmName.trim()) {
    return res.status(400).json({ error: "Please provide a law firm name." });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({
      error:
        "ANTHROPIC_API_KEY is not configured. Please set it in your .env file.",
    });
  }

  try {
    const brief = await generateBrief(firmName.trim());
    res.json(brief);
  } catch (err) {
    console.error("Brief generation error:", err);
    let message;
    if (err.status === 401) {
      message = "Invalid API key. Please check your ANTHROPIC_API_KEY.";
    } else if (err.status === 429) {
      message =
        "Rate limit exceeded. Your API plan's token limit has been reached. Please wait a minute and try again, or upgrade your plan at console.anthropic.com.";
    } else {
      message = err.message || "Failed to generate brief. Please try again.";
    }
    res.status(err.status || 500).json({ error: message });
  }
});

export default router;
