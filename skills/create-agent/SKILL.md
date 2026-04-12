---
name: create-agent
description: |
  Create a new Belake.ai agent definition in the import file. Generates name,
  description, system prompt, and suggested prompts from a natural-language
  requirement. Use when the user wants to create an agent, build a chatbot,
  generate a .belake.json file, or scaffold agent configuration for Belake.ai.
user-invocable: true
argument-hint: "<agent description, e.g. 'customer support agent for a SaaS company'>"
allowed-tools: Read, Write, Glob, Grep
context: fork
agent: belake-author
---

# Create Agent

Create a new agent definition inside a `.belake.json` import file.

## Steps

### 1. Ask for Destination

**ALWAYS** ask the user where to save the file before doing anything:

> "Where would you like me to save the import file? (e.g., `./agents.belake.json`)"

If the user already provided a path, use it.

### 2. Check for Existing File

Use `Glob` with `**/*.belake.json` to find existing import files. If the specified file exists, read it with `Read` — you will append the new agent to the existing `resources.agents` array.

### 3. Gather Requirements

From the user's description, determine:
- **name** — A clear, concise display name
- **description** — What the agent does (1-2 sentences)
- **prompt** — A detailed system prompt (see guidelines below)
- **languageModelRef** — Ask which language model to use, or suggest a default
- **suggestedPrompts** — Generate 3-5 conversation starters
- **Other optional fields** — Ask if needed: departments, tools, datasource, showSQLQuery

If the user provides a brief description, expand it into a full agent definition. If they provide detailed requirements, follow them precisely.

### 4. Generate the Agent

Create the agent object following this structure:

```json
{
  "refId": "agent-<kebab-case-name>",
  "name": "Agent Display Name",
  "description": "Clear description of what the agent does",
  "type": "CUSTOM",
  "languageModelRef": "<model-key>",
  "prompt": "Detailed system prompt...",
  "isDraft": false,
  "suggestedPrompts": [
    { "title": "Short Title", "message": "Full message text" },
    { "title": "Another Title", "message": "Another full message" },
    { "title": "Third Title", "message": "Third full message" }
  ]
}
```

### 5. Update References

If the agent references a language model, department, tool, or datasource that is not yet in the `references` block, add it:

```json
"references": {
  "languageModels": {
    "gpt-4o": { "name": "GPT-4o", "provider": "openai" }
  }
}
```

### 6. Write the File

- If the file is **new**: Create the full structure with `version`, `metadata`, `references`, and `resources`.
- If the file **exists**: Append the agent to `resources.agents` and merge any new references.
- Always update `metadata.updatedAt` with the current ISO timestamp.

### 7. Confirm

After writing, show the user a summary:

```
Created agent: "Agent Name"
  refId: agent-kebab-name
  Language Model: model-name
  Suggested Prompts: N
  Saved to: /path/to/file.belake.json
```

## System Prompt Guidelines

When generating a system prompt, include:

1. **Role**: "You are a [role] for [company/context]."
2. **Responsibilities**: What the agent handles (3-5 bullet points)
3. **Constraints**: What the agent should NOT do
4. **Tone**: Communication style (formal, friendly, technical, etc.)
5. **Language**: Which language(s) the agent should respond in
6. **Output format**: How to structure responses (if applicable)

Example:
```
You are a customer support agent for Acme Corp, a SaaS platform for project management.

Your responsibilities:
- Answer questions about product features and pricing
- Help users troubleshoot common issues
- Guide users through account setup and configuration
- Escalate complex technical issues to the engineering team

Constraints:
- Never share internal pricing negotiations or discounts
- Do not make promises about future features or timelines
- If you don't know the answer, say so clearly and offer to escalate

Tone: Professional but friendly. Use clear, simple language.
Language: Respond in the same language the user writes in.
```

## Schema Reference

Read `${CLAUDE_SKILL_DIR}/../../reference/belake-import.schema.json` for the full field definitions.
