import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { Mistral } from "@mistralai/mistralai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 3000);

if (!process.env.MISTRAL_API_KEY) {
  console.error("MISTRAL_API_KEY is not set. Start the server with MISTRAL_API_KEY=<your-key>.");
  process.exit(1);
}

const client = new Mistral({ apiKey: process.env.MISTRAL_API_KEY });
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const history: ChatMessage[] = [];

app.post("/api/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  history.push({ role: "user", content: message });

  try {
    const response = await client.chat.complete({
      model: "mistral-small-latest",
      messages: history,
    });

    const raw = response.choices?.[0]?.message?.content;
    const reply =
      typeof raw === "string"
        ? raw
        : (raw ?? [])
            .map((chunk) => (chunk.type === "text" ? chunk.text : ""))
            .join("");

    history.push({ role: "assistant", content: reply });
    return res.json({ reply });
  } catch (error) {
    history.pop();
    console.error("Mistral API error:", error);
    return res.status(502).json({ error: "Failed to get a response from Mistral." });
  }
});

app.listen(PORT, () => {
  console.log(`Mistral chat running at http://localhost:${PORT}`);
});
