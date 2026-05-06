import GLib from "gi://GLib";

export interface ShellResult {
  ok: boolean;
  status: number;
  stdout: string;
  stderr: string;
}

function decodeOutput(buffer: Uint8Array | null): string {
  if (!buffer) {
    return "";
  }

  return new TextDecoder().decode(buffer).trim();
}

function quoteForShell(value: string): string {
  return `'${value.replace(/'/g, `'"'"'`)}'`;
}

export function runShell(command: string): ShellResult {
  const wrapped = `/bin/sh -lc ${quoteForShell(command)}`;

  const [ok, stdoutRaw, stderrRaw, status] = GLib.spawn_command_line_sync(wrapped) as [
    boolean,
    Uint8Array | null,
    Uint8Array | null,
    number
  ];

  return {
    ok,
    status,
    stdout: decodeOutput(stdoutRaw),
    stderr: decodeOutput(stderrRaw)
  };
}

export function commandExists(command: string): boolean {
  const result = runShell(`command -v ${command} >/dev/null 2>&1`);
  return result.status === 0;
}
