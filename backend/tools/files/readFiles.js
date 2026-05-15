import fs from "fs";
import path from "path";

export function readFiles(projectName, filePaths) {
  const results = [];

  const projectPath = path.join(
    process.cwd(),
    "workspace",
    "projects",
    projectName
  );

  for (const filePath of filePaths) {
    try {
      const fullPath = path.join(
        projectPath,
        filePath
      );

      if (!fs.existsSync(fullPath)) {
        continue;
      }

      const content = fs.readFileSync(
        fullPath,
        "utf-8"
      );

      results.push({
        path: filePath,
        content,
      });
    } catch (error) {
      console.error(
        `Failed to read ${filePath}`
      );
    }
  }

  return results;
}