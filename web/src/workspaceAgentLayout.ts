export const WORKSPACE_AGENT_LAYOUT_STORAGE_KEY = "workspaceAgentLayout";

export type WorkspaceAgentLayout = "nested" | "separate" | "compact" | "agents";

export function parseWorkspaceAgentLayout(
  value: string | null | undefined,
): WorkspaceAgentLayout {
  return value === "separate" || value === "compact" || value === "agents"
    ? value
    : "nested";
}
