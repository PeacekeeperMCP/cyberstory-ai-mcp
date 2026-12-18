# CyberStory AI Power

Official remote MCP server for CyberStory AI. Browse and author interactive CyberStory fiction, search published stories and reading adventures, create and revise drafts, set cover/scene art styles, and submit stories for review.

## Authentication

Uses native Streamable HTTP (`https://cyberstory.ai/mcp`) with OAuth 2.1 (RFC 9728 + RFC 8414 + DCR + PKCE `S256`). Sign in when Kiro prompts for OAuth authorization.

## Tools

- `search_stories` (Read-only): Find published CyberStory stories by title, description, or genre and return book links.
- `list_my_stories` (Read-only): List your authored story titles, descriptions, and publishing status.
- `list_my_adventures` (Read-only): List your recent reading adventures and links to resume reading.
- `get_story_draft` (Read-only): Inspect a story draft and check whether submitting it for publishing is currently free.
- `create_story_draft` (Write): Draft a new interactive story from an idea (counts toward daily draft limit).
- `revise_story_draft` (Write): Regenerate an existing story draft from a new or refined idea.
- `set_story_image_style` (Write): Choose the cover and scene art style for a story draft.
- `submit_story_for_review` (Write (confirm)): Submit a draft to the CyberStory review queue for publishing (may spend usage credits unless free).

## Safety & Support

- Always prefer read-only inspection tools before proposing writes or credit-consuming operations.
- Privacy Policy: https://cyberstory.ai/privacy
- Terms of Service: https://cyberstory.ai/terms
- Support: `mcp@peacekeeper.com`
