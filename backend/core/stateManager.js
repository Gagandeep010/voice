import fs from "fs";
import path from "path";

const statePath = path.join(
  process.cwd(),
  "memory",
  "activeProject.json"
);

// Save active project
export function setActiveProject(projectName) {
  const data = {
    activeProject: projectName,
  };

  fs.writeFileSync(statePath, JSON.stringify(data, null, 2));
}

// Get active project
export function getActiveProject() {
  if (!fs.existsSync(statePath)) {
    return null;
  }

  const rawData = fs.readFileSync(statePath, "utf-8");
  const parsedData = JSON.parse(rawData);

  return parsedData.activeProject;
}