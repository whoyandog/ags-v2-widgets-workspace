export function clampPercent(value: number): number {
  if (Number.isNaN(value)) {
    return 0;
  }

  return Math.max(0, Math.min(100, value));
}

export function parseWpctlVolume(output: string): number | null {
  const match = output.match(/([0-9]*\.?[0-9]+)/);
  if (!match) {
    return null;
  }

  const raw = Number.parseFloat(match[1]);
  if (Number.isNaN(raw)) {
    return null;
  }

  return clampPercent(Math.round(raw * 100));
}

export function parsePactlVolume(output: string): number | null {
  const match = output.match(/(\d+)%/);
  if (!match) {
    return null;
  }

  const raw = Number.parseInt(match[1], 10);
  if (Number.isNaN(raw)) {
    return null;
  }

  return clampPercent(raw);
}