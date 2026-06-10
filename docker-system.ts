
import { runCommand } from "./docker-cli.ts";

export async function dockerSystemDf(): Promise<string> {
  return await runCommand("docker system df");
}

export async function dockerSystemPrune(): Promise<string> {
  return await runCommand("docker system prune -f");
}
