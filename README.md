# belakeai/skills — AI agent skills for Belake.ai

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Reusable AI agent skills for [Claude Code](https://docs.anthropic.com/en/docs/agents-and-tools/claude-code/overview), [Cursor](https://www.cursor.com/), [GitHub Copilot](https://github.com/features/copilot), and other AI coding agents — built to be installed via the [skills.sh](https://skills.sh) ecosystem.

Each skill encodes real-world workflows for creating and managing AI agents on the [Belake.ai](https://belake.ai) platform. Describe your requirements in natural language, and the skills generate a standardized `.belake.json` import file that you can upload to Belake.ai to auto-create all your agents.

Built by **[Belake.ai](https://belake.ai)** — the enterprise AI agent platform for building, deploying, and managing conversational AI agents at scale.

## Installation

### Option 1: Install All Skills

```bash
npx skills add belakeai/skills-for-belake
```

### Option 2: Install Specific Skills

```bash
npx skills add belakeai/skills-for-belake@create-agent
npx skills add belakeai/skills-for-belake@edit-agent
```

### Option 3: Claude Code Plugin

```bash
claude plugin install belakeai/skills-for-belake
```

### Manual Installation

Copy to your skills directory:

```bash
# Claude Code (global)
cp -r skills/<skill-name> ~/.claude/skills/

# Claude Code (project-level)
cp -r skills/<skill-name> .claude/skills/

# Cursor
cp -r skills/<skill-name> .cursor/skills/
```

## Available Skills

| Skill | Description | Triggers |
|-------|-------------|----------|
| `create-agent` | Create a new Belake.ai agent definition with name, system prompt, suggested prompts, and all metadata from a natural-language description | User wants to create an agent, build a chatbot, generate a `.belake.json` file, scaffold agent config |
| `edit-agent` | Edit an existing agent's properties — prompt, name, model, tools, departments, or any other field | User wants to modify an agent, update a prompt, change agent settings, improve an existing agent |

## Agent Templates

Templates are available as starting points when creating agents. Describe the type of agent you need and the skill will use the closest matching template.

| Template | Best For |
|----------|----------|
| `customer-support` | Customer inquiries, troubleshooting, escalation |
| `sales-assistant` | Lead qualification, product info, pricing |
| `hr-onboarding` | New employee guidance, policies, benefits |
| `it-helpdesk` | IT issues, password resets, software help |
| `knowledge-base` | Q&A from documents and knowledge bases |
| `data-analyst` | SQL queries, data exploration, insights |
| `content-writer` | Marketing copy, blog posts, social media |
| `internal-ops` | Process management, reporting, workflows |

## Quick Example

```
Create a customer support agent for Acme Corp that handles billing and technical issues
```

The skill will:
1. Ask you where to save the file
2. Generate the agent with a complete system prompt, suggested prompts, and all metadata
3. Save a `.belake.json` file ready for import into Belake.ai

## Import File Format

The generated `.belake.json` file follows a standardized schema:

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

- **`refId`** — Local reference ID for each agent. Resolved to a real ID during import.
- **`references`** — Symbolic names for resources in your Belake instance (language models, departments, tools). Mapped to real resources during import.
- **`resources.agents`** — Array of agent definitions to create.

## How Import Works

1. Generate a `.belake.json` file using the skills
2. Open Belake.ai platform → **Settings > Import**
3. Upload the file
4. Map symbolic references to real resources in your instance
5. Confirm — agents are created automatically

## Project Structure

```
skills/                  Skill implementations
  create-agent/          Create new agent
  edit-agent/            Edit existing agent
  _project-context/      Shared project context (internal)
  _reference/            API reference data (internal)
templates/agents/        Pre-built agent templates
reference/               JSON schema and API docs
agents/                  Sub-agent definitions
hooks/                   Session initialization (Claude Code)
```

## Connect

- [Belake.ai Platform](https://belake.ai)
- [GitHub](https://github.com/belakeai)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT
