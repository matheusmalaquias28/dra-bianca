import { readdir } from "node:fs/promises";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "revista");
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Páginas da revista: todas as imagens de `public/revista`, na ordem do nome
 * do arquivo (ordenação "natural": 2.jpg vem antes de 10.jpg).
 * A primeira imagem é a capa e a última, a contracapa.
 */
export async function getRevistaPages(): Promise<string[]> {
  let files: string[];
  try {
    files = await readdir(DIR);
  } catch {
    return [];
  }

  return files
    .filter((f) => IMAGE_EXT.test(f) && !f.startsWith("."))
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true, sensitivity: "base" }))
    .map((f) => `/revista/${encodeURIComponent(f)}`);
}
