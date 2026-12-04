// Tool names served by the hosted MCP endpoints. lib/mcp/tools in the app is the source of truth.

// The standard endpoint, https://bordfeed.com/api/mcp, serves these 14 tools.
export const STANDARD_TOOLS = [
	"search_jobs",
	"get_job",
	"get_jobs",
	"list_feeds",
	"poll_feed",
	"export_jobs",
	"create_feed",
	"get_feed",
	"list_templates",
	"update_feed",
	"delete_feed",
	"get_balance",
	"get_pricing",
	"create_topup_link",
];

// The ChatGPT endpoint, https://bordfeed.com/api/mcp/chatgpt, serves search and fetch
// (for ChatGPT deep research) and leaves out the two pricing and top-up tools.
const CHATGPT_EXCLUDED_TOOLS = ["get_pricing", "create_topup_link"];

// Reference list only: the ChatGPT endpoint takes OAuth only, so the API key smoke test cannot call it.
export const CHATGPT_TOOLS = [
	...STANDARD_TOOLS.filter((tool) => !CHATGPT_EXCLUDED_TOOLS.includes(tool)),
	"search",
	"fetch",
];

// Before 0.2.0, the standard endpoint also served search and fetch.
// The legacy branch is for the rollout window only: delete it once production reports 0.2.0.
export const LEGACY_STANDARD_TOOLS = [...STANDARD_TOOLS, "search", "fetch"];

export function expectedStandardTools(serverVersion) {
	return String(serverVersion ?? "").startsWith("0.1.") ? LEGACY_STANDARD_TOOLS : STANDARD_TOOLS;
}
