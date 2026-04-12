# Skills for Belake.ai

A skill plugin for AI coding tools (Claude Code, GitHub Copilot CLI) to rapidly create agent implementation packages for the [Belake.ai](https://belake.ai) platform.

Describe your requirements in natural language, and the skills generate a standardized `.belake.json` import file that you can upload to Belake.ai to auto-create all your agents.

## Quick Start

### Install the Plugin

```bash
claude plugin install belakeai/skills-for-belake
```

### Create Your First Agent

```
@belake:create-agent Create a customer support agent for Acme Corp that handles billing and technical issues
```

The skill will:
1. Ask you where to save the file
2. Generate the agent with a complete system prompt, suggested prompts, and all metadata
3. Save a `.belake.json` file ready for import

### Edit an Agent

```
@belake:edit-agent Make the customer support agent's prompt more formal and add Portuguese language support
```

## Available Skills

| Skill | Description |
|---|---|
| `/belake:create-agent` | Create a new agent from natural-language requirements |
| `/belake:edit-agent` | Edit an existing agent's properties |

## Agent Templates

Templates are available as starting points when creating agents. Just describe the type of agent you need and the skill will use the closest matching template.

| Template | Best For |
|---|---|
| `customer-support` | Customer inquiries, troubleshooting, escalation |
| `sales-assistant` | Lead qualification, product info, pricing |
| `hr-onboarding` | New employee guidance, policies, benefits |
| `it-helpdesk` | IT issues, password resets, software help |
| `knowledge-base` | Q&A from documents and knowledge bases |
| `data-analyst` | SQL queries, data exploration, insights |
| `content-writer` | Marketing copy, blog posts, social media |
| `internal-ops` | Process management, reporting, workflows |

## Import File Format

The `.belake.json` file follows a standardized schema:

```json
{
  "version": "1.0",
  "metadata": {
    "name": "My Implementation",
    "description": "Agents for Acme Corp",
    "clientName": "Acme Corp",
    "createdAt": "2026-04-10T12:00:00Z"
  },
  "references": {
    "languageModels": {
      "gpt-4o": { "name": "GPT-4o", "provider": "openai" }
    }
  },
  "resources": {
    "agents": [
      {
        "refId": "agent-customer-support",
        "name": "Customer Support Agent",
        "description": "Handles customer inquiries",
        "type": "CUSTOM",
        "languageModelRef": "gpt-4o",
        "prompt": "You are a customer support agent...",
        "suggestedPrompts": [
          { "title": "Help", "message": "I need help with my account" }
        ]
      }
    ]
  }
}
```

### Key Concepts

- **`refId`** — Local reference ID for each agent. Resolved to a real MongoDB ObjectId during import.
- **`references`** — Symbolic names for resources that already exist in your Belake instance (language models, departments, tools). You map them to real resources during the import step in the UI.
- **`resources.agents`** — Array of agent definitions to create.

## How Import Works

1. Generate a `.belake.json` file using the skills
2. Open Belake.ai platform → **Settings > Import**
3. Upload the file
4. Map symbolic references to real resources in your instance
5. Confirm — agents are created automatically

## Project Structure

```
.claude-plugin/          Plugin metadata
hooks/                   Session initialization
agents/                  Sub-agent definitions
  belake-author.md       Creates/edits agents
skills/                  Skill implementations
  create-agent/          Create new agent
  edit-agent/            Edit existing agent
templates/agents/        Pre-built agent templates
reference/               JSON schema and API docs
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT
