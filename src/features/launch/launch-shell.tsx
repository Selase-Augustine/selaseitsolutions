import { LaunchGate } from "./launch-gate";
import { parseLaunchConfig } from "./launch-state";

export function LaunchShell({ children }: { children: React.ReactNode }) {
  const config = parseLaunchConfig({
    NEXT_PUBLIC_LAUNCH_ENABLED: process.env.NEXT_PUBLIC_LAUNCH_ENABLED,
    NEXT_PUBLIC_LAUNCH_DATE: process.env.NEXT_PUBLIC_LAUNCH_DATE,
    NEXT_PUBLIC_LAUNCH_WINDOW_END: process.env.NEXT_PUBLIC_LAUNCH_WINDOW_END,
  });
  return <LaunchGate config={config}>{children}</LaunchGate>;
}
