
import { runCommand } from "./docker-cli.ts";

export async function dockerVolumes(): Promise<string> {
  return await runCommand("docker volume ls");
}

export async function dockerVolumeRm(volumeName: string): Promise<string> {
  return await runCommand(`docker volume rm ${volumeName}`);
}
