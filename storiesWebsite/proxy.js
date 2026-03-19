const openai = require('openai');
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json()); // Ensures the server can parse JSON body requests

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY environment variable");
}
const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions"; // Correct endpoint

app.post("/api/openai", async (req, res) => {
    const { prompt } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
    }

    try {
        const response = await fetch(OPENAI_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4", // Using GPT-4 model
                messages: [{ role: "user", content: prompt }], // Correct format for messages
                max_tokens: 150
            })
        });

        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error("Error fetching OpenAI response:", error);
        res.status(500).json({ error: "Failed to fetch OpenAI response" });
    }
});

app.listen(PORT, () => {
    console.log(`Proxy server running at http://localhost:${PORT}`);
});