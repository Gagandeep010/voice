import { createReactApp } from "../tools/react/createReactApp.js";
import { getActiveProject } from "./stateManager.js";
import { scanProject } from "../tools/workspace/scanProject.js";
import { readFiles } from "../tools/files/readFiles.js";
import { generateContent } from "../providers/gemini.js";
import { buildModifyProjectPrompt } from "../prompts/modifyReactProjectPrompt.js";
import { updateFiles } from "../tools/files/updateFiles.js";

export async function executePlan(plan) {
  switch (plan.type) {
    case "create_dashboard":
      return `📊 Dashboard generation coming next`;

    case "create_react_project": {
      const projectName = extractProjectName(plan.command);

      return await createReactApp(projectName);
    }

    case "modify_project": {
        const activeProject = getActiveProject();

        if (!activeProject) {
            return "❌ No active project found";
        }

        // Step 1: Scan project structure
        const projectStructure =
            scanProject(activeProject);

        // Step 2: Read important files
        const importantFiles = readFiles(
            activeProject,
            [
            "src/App.jsx",
            "src/App.css",
            "src/main.jsx",
            "package.json",
            ]
        );

        // Step 3: Build AI prompt
        const prompt = buildModifyProjectPrompt({
            command: plan.command,
            projectStructure,
            importantFiles,
        });

        console.log("\n🤖 Sending project to Gemini...\n");

        // Step 4: Generate AI response
        const aiResponse =
            await generateContent(prompt);

            console.log("\n🤖 Raw Gemini Response:\n");
            console.log(aiResponse);

            // Clean markdown if Gemini returns ```json
            if (!aiResponse) {
                return `
                ❌ Gemini did not return a response.

                Possible reasons:
                - API overloaded
                - Rate limit reached
                - Network issue
                `;
                }

                const cleanedResponse = aiResponse
                .replace(/```json/g, "")
                .replace(/```/g, "")
                .trim();

            try {
            // Parse AI JSON
            let parsedResponse;

                try {
                // Extract JSON safely
                const jsonMatch =
                    cleanedResponse.match(/\{[\s\S]*\}/);

                if (!jsonMatch) {
                    throw new Error("No JSON found");
                }

                const safeJson = jsonMatch[0]
                    .replace(/\r/g, "")
                    .replace(/\t/g, " ");

                parsedResponse = JSON.parse(safeJson);
                } catch (error) {
                console.error(
                    "JSON Parse Error:",
                    error
                );

                return `
                ❌ Failed to parse AI response.

                AI returned invalid JSON.
                `;
            }

            // Update project files
            updateFiles(
                activeProject,
                parsedResponse.files
            );

            return `
            ✅ Project updated successfully!

            📝 Summary:
            ${parsedResponse.summary}
            `;
            } catch (error) {
            console.error(error);

            return `
            ❌ Failed to parse AI response
            `;
        }
    }

    default:
      return `❌ Unknown command`;
  }
}

// Simple project name extractor
function extractProjectName(command) {
  return command
    .toLowerCase()
    .replace("create", "")
    .replace("build", "")
    .replace("app", "")
    .trim()
    .replace(/\s+/g, "-");
}