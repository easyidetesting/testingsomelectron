
import { runCommand } from "./docker-cli.ts";

export async function dockerComposeUp(path: string): Promise<string> {
  return await runCommand(`docker-compose -f ${path} up -d`);
}

export async function dockerComposeDown(path: string): Promise<string> {
  return await runCommand(`docker-compose -f ${path} down`);
}

export async function dockerComposePs(path: string): Promise<string> {
  return await runCommand(`docker-compose -f ${path} ps`);
}

export async function dockerComposeBuild(path: string): Promise<string> {
  return await runCommand(`docker-compose -f ${path} build`);
}
