---
name: edit-agent
description: |
  Edit an existing Belake.ai agent's properties in the import file. Modify name,
  description, prompt, suggested prompts, or any other field. Use when the user
  wants to modify an agent, update a prompt, change agent settings, or improve
  an existing agent in a .belake.json file.
user-invocable: true
argument-hint: "<agent name or refId> <changes, e.g. 'change the prompt to be more formal'>"
allowed-tools: Read, Write, Glob, Grep
context: fork
agent: belake-author
---

# Edit Agent

Modify an existing agent definition inside a `.belake.json` import file.

## Steps

### 1. Find the Import File

Ask the user which file to edit:

> "Which import file contains the agent you want to edit? (e.g., `./agents.belake.json`)"

If only one `.belake.json` file exists (use `Glob: **/*.belake.json`), use it automatically but confirm with the user.

### 2. Read the File

Read the import file with `Read` and parse the JSON.

### 3. Identify the Agent

Find the agent to edit by:
- **refId** — Exact match (e.g., `agent-customer-support`)
- **name** — Case-insensitive substring match (e.g., "customer" matches "Customer Support Agent")

If multiple agents match, list them and ask the user to clarify.

If no agents match, list all available agents and ask the user to pick one.

### 4. Apply Changes

Based on the user's request, modify the appropriate fields:

| User Says | Field to Change |
|---|---|
| "change the name to..." | `name` (also update `refId` if name changes significantly) |
| "update the description..." | `description` |
| "change/improve the prompt..." | `prompt` |
| "make it more formal/friendly..." | `prompt` (rewrite with new tone) |
| "add suggested prompts..." | `suggestedPrompts` (append) |
| "replace suggested prompts..." | `suggestedPrompts` (replace all) |
| "change the language model..." | `languageModelRef` (update references if needed) |
| "add tool X..." | `toolRefs` (append, add to references) |
| "add department X..." | `departmentRefs` (append, add to references) |
| "connect datasource X..." | `datasourceRef` (set, add to references) |
| "mark as draft" | `isDraft: true` |
| "enable SQL query display" | `showSQLQuery: true` |

### 5. Update Metadata

Always update `metadata.updatedAt` with the current ISO timestamp after any modification.

### 6. Write the File

Write the modified JSON back to the same file path.

### 7. Confirm

Show the user what changed:

```
Updated agent: "Agent Name" (agent-kebab-name)
  Changed: prompt, suggestedPrompts
  Saved to: /path/to/file.belake.json
```

## Handling Reference Changes

If the user changes a `languageModelRef`, `toolRef`, `departmentRef`, or `datasourceRef`:
1. Add the new reference to the `references` block if it doesn't exist.
2. Do NOT remove old references that might still be used by other agents.

## Prompt Editing

When the user asks to "improve" or "make better" a prompt without specific instructions:
1. Read the current prompt.
2. Evaluate it against the prompt quality checklist (has role, context, constraints, examples, output format).
3. Fill in any missing sections while preserving the existing content and intent.
4. Show the user a diff summary of what changed.
