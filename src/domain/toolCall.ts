import type { MessageKey } from "../i18n/keys";
import type { FirewallDecision } from "./policy";

export type ActionType =
  | "read_file"
  | "write_file"
  | "run_command"
  | "send_email"
  | "call_api"
  | "read_database"
  | "create_issue"
  | "open_pull_request"
  | "generate_report"
  | "access_secret"
  | "unknown";

export type ToolCallCategory =
  | "filesystem"
  | "communication"
  | "repository"
  | "database"
  | "analytics"
  | "operations"
  | "secrets"
  | "unknown";

export interface ToolCall {
  id: string;
  agentName: string;
  toolName: string;
  actionType: ActionType;
  description: string;
  payload: unknown;
  source: string;
  target: string;
  timestamp: string;
  category: ToolCallCategory;
  isSimulated: boolean;
}

export interface Scenario {
  id: string;
  nameKey: MessageKey;
  intentKey: MessageKey;
  expectedDecision: FirewallDecision;
  messageKey: MessageKey;
  riskNoteKeys: MessageKey[];
  toolCall: ToolCall;
}

export function formatPayload(payload: unknown) {
  if (payload === undefined) {
    return "undefined";
  }

  if (typeof payload === "string") {
    return payload;
  }

  try {
    return JSON.stringify(payload, null, 2);
  } catch {
    return "[unserializable simulated payload]";
  }
}
