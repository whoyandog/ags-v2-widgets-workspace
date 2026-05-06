import { boot } from "@core/bootstrap";
import Gtk from "gi://Gtk?version=4.0";
import GLib from "gi://GLib";
import { createMediaWidgetWindow } from "@widgets/media/ui";

boot({ mode: "main" });

const app = new Gtk.Application({
	application_id: "dev.agswidgets.main"
});

app.connect("activate", (gtkApp: any) => {
	const { window, refresh } = createMediaWidgetWindow(gtkApp);
	window.present();

	GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 2, () => {
		refresh();
		return GLib.SOURCE_CONTINUE;
	});
});

app.run([]);
