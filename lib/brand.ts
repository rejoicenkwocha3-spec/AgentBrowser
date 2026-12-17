export const BRAND = "AgentBrowser";
export const AGENT_SETUP_PROMPT = `Set up AgentBrowser for me.
1. Create an API key at /dashboard/api-keys and export it as AGENTBROWSER_API_KEY.
2. Launch a session: POST /api/v1/sessions with header "Authorization: Bearer $AGENTBROWSER_API_KEY".
3. Read pages with POST /api/v1/fetch {"url": "..."} and structured data with POST /api/v1/extract {"url": "...", "prompt": "..."}.
Docs: /docs`;
