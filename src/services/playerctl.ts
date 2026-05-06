import { commandExists, runShell } from "@shared/shell";

export type PlayerStatus = "Playing" | "Paused" | "Stopped" | "Unknown";

function canUsePlayerctl(): boolean {
  return commandExists("playerctl");
}

export function previousTrack(): void {
  if (!canUsePlayerctl()) {
    return;
  }

  runShell("playerctl previous");
}

export function nextTrack(): void {
  if (!canUsePlayerctl()) {
    return;
  }

  runShell("playerctl next");
}

export function togglePlayPause(): void {
  if (!canUsePlayerctl()) {
    return;
  }

  runShell("playerctl play-pause");
}

export function getPlayerStatus(): PlayerStatus {
  if (!canUsePlayerctl()) {
    return "Unknown";
  }

  const result = runShell("playerctl status");
  if (result.status !== 0) {
    return "Unknown";
  }

  const text = result.stdout.trim();
  if (text === "Playing" || text === "Paused" || text === "Stopped") {
    return text;
  }

  return "Unknown";
}
