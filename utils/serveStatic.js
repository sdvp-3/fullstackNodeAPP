import path from "node:path";
import fs from "node:fs/promises";
import { sendResponse } from "./sendResponse.js";
import { getContentType } from "./getContentType.js";
export async function serveStatic(baseDir, req, res) {
  const publicPath = path.join(
    baseDir,
    "public",
    req.url === "/" ? "index.html" : req.url,
  );

  try {
    const content = await fs.readFile(publicPath);
    const ext = path.extname(publicPath);
    const contentType = getContentType(ext);
    sendResponse(res, 200, contentType, content);
  } catch (err) {
    
    if(err.code){
      
    }
  }
}
