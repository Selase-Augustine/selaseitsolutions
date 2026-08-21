export type LaunchConfig = { enabled: boolean; launchDate: string; windowEnd: string };
export type LaunchPhase = "normal" | "prelaunch" | "countdown";

export function parseLaunchConfig(environment: Record<string, string | undefined>): LaunchConfig {
  return {
    enabled: environment.NEXT_PUBLIC_LAUNCH_ENABLED?.trim().toLowerCase() === "true",
    launchDate: environment.NEXT_PUBLIC_LAUNCH_DATE?.trim() || "",
    windowEnd: environment.NEXT_PUBLIC_LAUNCH_WINDOW_END?.trim() || "",
  };
}

export function getLaunchPhase(config: LaunchConfig, now = Date.now()): LaunchPhase {
  if (!config.enabled) return "normal";
  const launchTime = Date.parse(config.launchDate);
  const windowEnd = Date.parse(config.windowEnd);
  if (!Number.isFinite(launchTime) || !Number.isFinite(windowEnd) || windowEnd < launchTime) return "normal";
  if (now < launchTime) return "prelaunch";
  if (now <= windowEnd) return "countdown";
  return "normal";
}
