import ollama from "ollama";

export async function createEmbedding(text: string) {
  const response = await ollama.embeddings({
    model: "mxbai-embed-large",
    prompt: text,
  });

  return response.embedding;
}