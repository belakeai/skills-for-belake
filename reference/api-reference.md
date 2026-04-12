# Belake.ai API Reference — Agent Endpoints

## V1 Agents Controller (`/v1/agents`)

### Create Agent
`POST /v1/agents`

**Required fields:**
| Field | Type | Description |
|---|---|---|
| `name` | string | Agent display name |
| `description` | string | Agent description |
| `languageModelId` | string | Language model MongoDB ObjectId |
| `prompt` | string | System prompt |

**Optional fields:**
| Field | Type | Default | Description |
|---|---|---|---|
| `score` | number | null | Quality score (0-100) |
| `departmentsIds` | string[] | [] | Department IDs with access |
| `isDraft` | boolean | false | Create as draft |
| `datasourceId` | string | null | Connected datasource ID |
| `filesIds` | string[] | [] | Attached file IDs |
| `foldersIds` | string[] | [] | Attached folder IDs |
| `tools` | string[] | [] | Tool IDs the agent can use |
| `suggestedPrompts` | {title, message}[] | [] | Conversation starters |
| `workspace` | string | null | Workspace ID |
| `showSQLQuery` | boolean | false | Show SQL in context |
| `promptScore` | object | null | Prompt evaluation data |

### Update Agent
`PATCH /v1/agents/:id`

All fields from Create are optional. Additional fields:
- `isActive` / `active` (boolean) — Active status
- `iconUrl` (string) — Base64 encoded icon
- `workspaceId` (string) — Alternative workspace field

### Other Endpoints
- `GET /v1/agents/availables` — List all agents
- `GET /v1/agents/paginated` — Paginated list with filters
- `GET /v1/agents/:id` — Get agent by ID
- `PUT /v1/agents/:id` — Publish agent (draft → live)
- `DELETE /v1/agents/:id` — Delete agent
- `GET /v1/agents/:agentId/draft` — Get draft version

## Agent Types
- `DEFAULT` — System-provided agents
- `CUSTOM` — User-created agents (used by import)
- `INTERNAL` — Internal system agents
- `GENERIC` — Generic agents

## Validation Rules
- Language model must exist and be connectable
- All referenced departments must exist
- All referenced files/folders must exist
- All referenced tools must exist
- Datasource and files/folders are mutually exclusive (files take priority)
