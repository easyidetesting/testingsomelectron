
import { runCommand } from "./docker-cli.ts";

export async function dockerPs(): Promise<string> {
  return await runCommand("docker ps -a");
}

export async function dockerStart(containerId: string): Promise<string> {
  return await runCommand(`docker start ${containerId}`);
}

export async function dockerStop(containerId: string): Promise<string> {
  return await runCommand(`docker stop ${containerId}`);
}

export async function dockerRm(containerId: string): Promise<string> {
  return await runCommand(`docker rm ${containerId}`);
}

export async function dockerLogs(containerId: string): Promise<string> {
  return await runCommand(`docker logs ${containerId}`);
}
