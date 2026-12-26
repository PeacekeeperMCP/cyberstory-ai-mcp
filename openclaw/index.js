// The hosted MCP server is declared statically in openclaw.plugin.json.
// OpenClaw requires a native code-plugin package to declare an entrypoint, so this entry registers nothing.
export default {
  id: "cyberstory-ai",
  name: "CyberStory AI",
  description: "Browse and author interactive CyberStory fiction, manage story drafts, choose cover and scene art styles, and submit stories for review via OAuth MCP.",
  register() {},
};
