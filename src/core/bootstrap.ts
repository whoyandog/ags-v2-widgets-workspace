export type AppMode = "main" | "sandbox";

export interface BootOptions {
  mode: AppMode;
}

export function boot(options: BootOptions): void {
  const modeText = options.mode === "sandbox" ? "sandbox" : "main";
  console.log(`[ags-widgets] boot mode=${modeText}`);
}
