import Gtk from "gi://Gtk?version=4.0";
import {
  nextTrack,
  previousTrack,
  togglePlayPause,
  type PlayerStatus
} from "@services/playerctl";
import { setSystemVolumePercent } from "@services/volume";
import { readMediaWidgetState } from "./state";

function playPauseLabel(status: PlayerStatus): string {
  if (status === "Playing") {
    return "Pause";
  }

  return "Play";
}

function statusText(status: PlayerStatus): string {
  if (status === "Unknown") {
    return "Player: not found or inactive";
  }

  return `Player: ${status}`;
}

export function createMediaWidgetWindow(gtkApp: any): {
  window: any;
  refresh: () => void;
} {
  const window = new Gtk.ApplicationWindow({
    application: gtkApp,
    title: "Media Controls",
    default_width: 360,
    default_height: 160
  });

  const root = new Gtk.Box({
    orientation: Gtk.Orientation.VERTICAL,
    spacing: 12,
    margin_top: 16,
    margin_bottom: 16,
    margin_start: 16,
    margin_end: 16
  });

  const status = new Gtk.Label({ xalign: 0 });
  const controls = new Gtk.Box({
    orientation: Gtk.Orientation.HORIZONTAL,
    spacing: 8
  });

  const previous = new Gtk.Button({ label: "Prev" });
  const playPause = new Gtk.Button({ label: "Play" });
  const next = new Gtk.Button({ label: "Next" });

  controls.append(previous);
  controls.append(playPause);
  controls.append(next);

  const volumeLabel = new Gtk.Label({ xalign: 0 });
  const volumeSlider = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, 0, 100, 1);
  volumeSlider.set_hexpand(true);
  volumeSlider.set_draw_value(true);

  let isSyncingSlider = false;

  const refresh = (): void => {
    const state = readMediaWidgetState();

    status.set_label(statusText(state.playerStatus));
    playPause.set_label(playPauseLabel(state.playerStatus));
    volumeLabel.set_label(`Volume: ${Math.round(state.volumePercent)}%`);

    isSyncingSlider = true;
    volumeSlider.set_value(state.volumePercent);
    isSyncingSlider = false;
  };

  previous.connect("clicked", () => {
    previousTrack();
    refresh();
  });

  playPause.connect("clicked", () => {
    togglePlayPause();
    refresh();
  });

  next.connect("clicked", () => {
    nextTrack();
    refresh();
  });

  volumeSlider.connect("value-changed", () => {
    if (isSyncingSlider) {
      return;
    }

    setSystemVolumePercent(volumeSlider.get_value());
    refresh();
  });

  root.append(status);
  root.append(controls);
  root.append(volumeLabel);
  root.append(volumeSlider);

  window.set_child(root);

  refresh();

  return { window, refresh };
}
