import { commandExists, runShell } from "@shared/shell";
import {
  clampPercent,
  parsePactlVolume,
  parseWpctlVolume
} from "./volume-logic";

type VolumeBackend = "wpctl" | "pactl" | null;

let cachedBackend: VolumeBackend | undefined;

function resolveBackend(): VolumeBackend {
  if (cachedBackend !== undefined) {
    return cachedBackend;
  }

  if (commandExists("wpctl")) {
    cachedBackend = "wpctl";
    return cachedBackend;
  }

  if (commandExists("pactl")) {
    cachedBackend = "pactl";
    return cachedBackend;
  }

  cachedBackend = null;
  return cachedBackend;
}

export function getSystemVolumePercent(): number {
  const backend = resolveBackend();

  if (backend === "wpctl") {
    const result = runShell("wpctl get-volume @DEFAULT_AUDIO_SINK@");
    const parsed = parseWpctlVolume(result.stdout);
    return parsed ?? 0;
  }

  if (backend === "pactl") {
    const result = runShell("pactl get-sink-volume @DEFAULT_SINK@ | head -n1");
    const parsed = parsePactlVolume(result.stdout);
    return parsed ?? 0;
  }

  return 0;
}

export function setSystemVolumePercent(percent: number): void {
  const backend = resolveBackend();
  const clamped = clampPercent(percent);

  if (backend === "wpctl") {
    const linear = (clamped / 100).toFixed(2);
    runShell(`wpctl set-volume @DEFAULT_AUDIO_SINK@ ${linear}`);
    return;
  }

  if (backend === "pactl") {
    runShell(`pactl set-sink-volume @DEFAULT_SINK@ ${Math.round(clamped)}%`);
  }
}
