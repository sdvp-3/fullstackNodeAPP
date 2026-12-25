import path from "node:path";
import fs from "node:fs/promises";

export async function getData() {
  try {
    const pathDir = path.join("data", "data.json");
    const fileRead = await fs.readFile(pathDir, "utf8");
    const jsonParse = await JSON.parse(fileRead);
    return jsonParse;
  } catch (err) {
    return []
  }
}
