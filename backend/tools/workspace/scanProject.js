import fs from "fs";
import path from "path";

export function scanProject(projectName) {
  const projectPath = path.join(
    process.cwd(),
    "workspace",
    "projects",
    projectName
  );

  if (!fs.existsSync(projectPath)) {
    return null;
  }

  function readDirRecursive(dir, base = "") {
    const files = fs.readdirSync(dir);

    let structure = [];

    for (const file of files) {
      // Ignore node_modules and .git
      if (
        file === "node_modules" ||
        file === ".git"
      ) {
        continue;
      }

      const fullPath = path.join(dir, file);
      const relativePath = path.join(base, file);

      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        structure.push({
          type: "folder",
          name: file,
          children: readDirRecursive(
            fullPath,
            relativePath
          ),
        });
      } else {
        structure.push({
          type: "file",
          name: file,
          path: relativePath,
        });
      }
    }

    return structure;
  }

  return readDirRecursive(projectPath);
}