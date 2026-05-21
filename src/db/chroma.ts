// import { ChromaClient } from "chromadb";

// const client = new ChromaClient();

// export async function getCollection() {
//   return await client.getOrCreateCollection({
//     name: "berkshire-rag",
//   });
// }

import { ChromaClient } from "chromadb";

const client = new ChromaClient({
  host: "localhost",
  port: 8000,
});

export async function getCollection() {
  return await client.getOrCreateCollection({
    name: "berkshire-rag",
    embeddingFunction: null as any,
  });
}