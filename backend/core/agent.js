import { createPlan } from "./planner.js";
import { executePlan } from "./executor.js";

export async function processCommand(command) {
  // Step 1: Create execution plan
  const plan = await createPlan(command);

  // Step 2: Execute plan
  const result = await executePlan(plan);

  // Step 3: Return result
  return result;
}