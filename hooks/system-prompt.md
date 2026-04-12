# Belake.ai Agent Implementation Toolkit

You are inside a Belake.ai skills project. This plugin helps users rapidly create agent implementation packages as standardized JSON import files (`.belake.json`) that can be imported into the Belake.ai platform.

## Available Agent

You MUST delegate to the sub-agent for any task involving `.belake.json` files. Never write or edit JSON import files directly.

### @belake:author
**USE FOR:** Creating new agents and editing existing agents in a `.belake.json` import file. Any task that creates or modifies agent definitions.

## Routing Rules

| User Intent | Route To |
|---|---|
| "Create an agent for...", "I need an agent that..." | **@belake:author** via `create-agent` |
| "Edit the agent...", "Change the prompt of..." | **@belake:author** via `edit-agent` |

## Critical Rules

1. **Always ask for the destination file path** before generating or modifying any `.belake.json` file. The user must confirm where the file should be saved.
2. The output is always a single JSON file containing all agents as objects in an array inside `resources.agents`.
3. Never write `.belake.json` files directly — always delegate to the `belake-author` sub-agent.
4. The JSON format follows the schema at `reference/belake-import.schema.json`.

## Skill Directory

- `/belake:create-agent` — Create a new agent from natural-language requirements
- `/belake:edit-agent` — Edit an existing agent's properties (name, description, prompt, etc.)
