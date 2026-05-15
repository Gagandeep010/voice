export function buildModifyProjectPrompt({
  command,
  projectStructure,
  importantFiles,
}) {
  return `
You are an expert React developer.

The user wants to modify an existing React project.

USER REQUEST:
${command}

PROJECT STRUCTURE:
${JSON.stringify(projectStructure, null, 2)}

IMPORTANT FILES:
${JSON.stringify(importantFiles, null, 2)}

Your task:
1. Understand the project
2. Decide which files need modification
3. Return ONLY valid JSON

Return format:

{
  "summary": "short summary",
  "files": [
    {
      "path": "src/App.jsx",
      "content": "updated full file content"
    }
  ]
}

IMPORTANT:
- Return ONLY JSON
- No markdown
- No explanations
- No code blocks
`;
}