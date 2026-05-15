import readline from "readline";
import { processCommand } from "./core/agent.js";
import { getActiveProject } from "./core/stateManager.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("\n🚀 VoxCode CLI Started");
console.log("Type 'exit' to quit\n");

function startCLI() {
  rl.question("> ", async (input) => {
    const command = input.trim();

    if (command.toLowerCase() === "exit") {
      console.log("\n👋 Exiting VoxCode...\n");

      rl.close();
      process.exit(0);
    }

    try {
      console.log(
        "\n📁 Active Project:",
        getActiveProject() || "None"
      );

      const response = await processCommand(command);

      console.log(`\n${response}\n`);
    } catch (error) {
      console.error("\n❌ Error:", error.message, "\n");
    }

    startCLI();
  });
}

startCLI();