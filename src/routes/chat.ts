import express from "express";
import { getCollection } from "../db/chroma";
import { createEmbedding } from "../embeddings/createEmbedding";

const ollama = require("ollama").default || require("ollama");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;

    const queryEmbedding = await createEmbedding(question);

    const collection = await getCollection();

    const results = await collection.query({
      queryEmbeddings: [queryEmbedding],
      nResults: 5,
    });

    const retrievedChunks =
      results.documents?.[0]?.filter(Boolean).join("\n") || "";

    const response = await ollama.chat({
      model: "llama3",
      messages: [
        {
          role: "system",
          content: `Use ONLY this context:\n\n${retrievedChunks}`,
        },
        {
          role: "user",
          content: question,
        },
      ],
    });

    res.json({
      answer: response.message.content,
      sources: results.metadatas?.[0] || [],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

export default router;