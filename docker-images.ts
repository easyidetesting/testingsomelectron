
import { runCommand } from "./docker-cli.ts";

export async function dockerImages(): Promise<string> {
  return await runCommand("docker images");
}

export async function dockerRmi(imageId: string): Promise<string> {
  return await runCommand(`docker rmi ${imageId}`);
}

export async function dockerBuild(path: string, tag: string): Promise<string> {
  return await runCommand(`docker build -t ${tag} ${path}`);
}
