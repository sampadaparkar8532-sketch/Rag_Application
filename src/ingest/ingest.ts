import fs from "fs";
import path from "path";

import { parsePDF } from "../utils/parsePdf";
import { chunkText } from "../utils/chunkText";
import { createEmbedding } from "../embeddings/createEmbedding";
import { getCollection } from "../db/chroma";

async function ingest() {
  const dataFolder = "./data";

  const files = fs.readdirSync(dataFolder);

  const collection = await getCollection();

  for (const file of files) {
    const filePath = path.join(dataFolder, file);

    console.log(`Processing ${file}`);

    const text = await parsePDF(filePath);

    const chunks = chunkText(text);

    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];

      if (!chunk) continue;

      const embedding = await createEmbedding(chunk);

      await collection.add({
        ids: [`${file}-${i}`],
        documents: [chunk],
        embeddings: [embedding],
        metadatas: [
          {
            source: file,
          },
        ],
      });

      console.log(`Stored chunk ${i}`);
    }
  }

  console.log("Ingestion completed");
}

ingest();