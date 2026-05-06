export type WidgetLoadState = "loading" | "ready" | "error";

export interface WidgetState<TData> {
  status: WidgetLoadState;
  data: TData | null;
  error: string | null;
}
