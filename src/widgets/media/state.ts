import { getPlayerStatus, type PlayerStatus } from "@services/playerctl";
import { getSystemVolumePercent } from "@services/volume";

export interface MediaWidgetState {
  playerStatus: PlayerStatus;
  volumePercent: number;
}

export function readMediaWidgetState(): MediaWidgetState {
  return {
    playerStatus: getPlayerStatus(),
    volumePercent: getSystemVolumePercent()
  };
}
