import fs from "fs";
import path from "path";

export function updateFiles(projectName, files) {
  const projectPath = path.join(
    process.cwd(),
    "workspace",
    "projects",
    projectName
  );

  for (const file of files) {
    try {
      const fullPath = path.join(
        projectPath,
        file.path
      );

      // Ensure folder exists
      const dirName = path.dirname(fullPath);

      if (!fs.existsSync(dirName)) {
        fs.mkdirSync(dirName, {
          recursive: true,
        });
      }

      // Write file
      fs.writeFileSync(
        fullPath,
        file.content,
        "utf-8"
      );

      console.log(
        `✅ Updated: ${file.path}`
      );
    } catch (error) {
      console.error(
        `❌ Failed to update ${file.path}`
      );

      console.error(error);
    }
  }
}