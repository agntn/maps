import { createMcpServer as createToolServer } from "@agntn/tools/mcp";
import type { Server } from "@modelcontextprotocol/server";
import { serverInfo } from "./server-info.ts";
import { sourceChangeCheck } from "./source-change.ts";
import { mapsTools } from "./tools.ts";

const RESTART = "src/ changed under this server, restart it to load the new code";

/** Counted from process start, so a pull during the first imports counts too. */
const changed = import.meta.url.endsWith(".ts")
  ? sourceChangeCheck(import.meta.dirname, performance.timeOrigin)
  : undefined;

/**
 * An unconnected MCP server with the maps tools. From `src/`, it won't navigate by a redrawn map.
 *
 * @returns {Server} The server, ready to connect.
 */
export function createMcpServer(): Server {
  if (!changed) return createToolServer(serverInfo, mapsTools);
  return createToolServer(serverInfo, mapsTools, {
    refuse: () => (changed() ? RESTART : undefined),
  });
}
