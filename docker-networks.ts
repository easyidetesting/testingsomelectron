
import { runCommand } from "./docker-cli.ts";

export async function dockerNetworks(): Promise<string> {
  return await runCommand("docker network ls");
}

export async function dockerNetworkCreate(networkName: string): Promise<string> {
  return await runCommand(`docker network create ${networkName}`);
}

export async function dockerNetworkRm(networkName: string): Promise<string> {
  return await runCommand(`docker network rm ${networkName}`);
}
