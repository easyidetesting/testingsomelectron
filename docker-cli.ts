
export async function runCommand(command: string): Promise<string> {
  const p = Deno.run({
    cmd: ["sh", "-c", command],
    stdout: "piped",
    stderr: "piped",
  });

  const { success } = await p.status();
  const output = await p.output();
  const error = await p.stderrOutput();

  p.close();

  if (!success) {
    throw new Error(`Command failed: ${new TextDecoder().decode(error)}`);
  }

  return new TextDecoder().decode(output);
}
