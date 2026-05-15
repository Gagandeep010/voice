import { execSync, spawn } from "child_process";
import path from "path";
import fs from "fs";
import open from "open";
import { setActiveProject } from "../../core/stateManager.js";

export async function createReactApp(projectName) {
  const projectsPath = path.join(
    process.cwd(),
    "workspace",
    "projects"
  );

  // Ensure projects directory exists
  if (!fs.existsSync(projectsPath)) {
    fs.mkdirSync(projectsPath, { recursive: true });
  }

  const projectPath = path.join(projectsPath, projectName);

  // Prevent duplicate project creation
  if (fs.existsSync(projectPath)) {
    return `❌ Project "${projectName}" already exists`;
  }

  try {
    console.log("\n⚛️ Creating Vite React app...\n");

    // Step 1: Create Vite App
    execSync(
      `echo y | npx create-vite@latest ${projectName} --template react`,
      {
        cwd: projectsPath,
        stdio: "inherit",
        shell: true,
      }
    );

    // Step 2: Install Dependencies
    console.log("\n📦 Installing dependencies...\n");

    execSync(`npm install`, {
      cwd: projectPath,
      stdio: "inherit",
      shell: true,
    });

    // Step 3: Run Dev Server
    console.log("\n🚀 Starting React app...\n");

    const devServer = spawn(`npm`, [`run`, `dev`], {
        cwd: projectPath,
        shell: true,
    });

    // Capture terminal output
    devServer.stdout.on("data", (data) => {
        console.log(`\n[DEV SERVER]: ${data}`);
    });

    devServer.stderr.on("data", (data) => {
        console.error(`\n[DEV ERROR]: ${data}`);
    });

    // Give Vite time to start
    setTimeout(() => {
    open("http://localhost:5173");
    }, 5000);;

    setActiveProject(projectName);

    return `✅ React project "${projectName}" is running`;
  } catch (error) {
    console.error(error);

    return `❌ Failed to create React project`;
  }
}