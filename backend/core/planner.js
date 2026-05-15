export async function createPlan(command) {
  const lowerCommand = command.toLowerCase();

  // Create Dashboard
  if (
    lowerCommand.includes("dashboard") &&
    (lowerCommand.includes(".xlsx") ||
      lowerCommand.includes(".csv"))
  ) {
    return {
      type: "create_dashboard",
      command,
    };
  }

  // Create React Project
  if (
    lowerCommand.includes("create") ||
    lowerCommand.includes("build")
  ) {
    return {
      type: "create_react_project",
      command,
    };
  }

  // Modify Existing Project
  if (
    lowerCommand.includes("add") ||
    lowerCommand.includes("change") ||
    lowerCommand.includes("modify") ||
    lowerCommand.includes("update")
  ) {
    return {
      type: "modify_project",
      command,
    };
  }

  // Unknown
  return {
    type: "unknown",
    command,
  };
}