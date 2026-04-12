---
user-invocable: false
name: _project-context
description: "Shared project context for all Belake sub-agents. Defines file discovery patterns, naming conventions, and the import file structure."
allowed-tools: Read, Glob, Grep
---

# Belake Project Context

This skill provides shared context for all Belake sub-agents.

## File Discovery

To find existing import files in the workspace:
```
Glob: **/*.belake.json
```

## File Naming Convention

Import files use the `.belake.json` extension. Recommended naming:
- `<client-name>.belake.json` — For client-specific implementations
- `agents.belake.json` — Generic default name

## Critical Rule: Destination Path

**ALWAYS ask the user for the destination file path before creating or modifying any file.** Never assume a path. If the user has already provided one in the conversation, confirm it.

## Schema Location

The JSON Schema for the import format is at:
```
${CLAUDE_PLUGIN_ROOT}/reference/belake-import.schema.json
```

## API Reference Location

The Belake API field mapping is at:
```
${CLAUDE_PLUGIN_ROOT}/reference/api-reference.md
```

## Template Location

Pre-built agent templates are at:
```
${CLAUDE_PLUGIN_ROOT}/templates/agents/*.json
```

## refId Convention

Every resource in the import file gets a `refId` for internal cross-referencing:
- Agents: `agent-<kebab-case-name>` (e.g., `agent-customer-support`)
- Format: lowercase, hyphens only, no spaces or special characters

## Reference Keys Convention

Symbolic references in the `references` block use kebab-case keys:
- Language models: `gpt-4o`, `claude-3-sonnet`, `azure-gpt-4`
- Departments: `sales-dept`, `engineering`, `hr`
- Tools: `web-search`, `calculator`, `email-sender`
- Datasources: `main-database`, `analytics-db`
