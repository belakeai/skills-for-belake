---
user-invocable: false
name: _reference
description: "Belake API reference tables: agent fields, types, validation rules, and field mapping between import format and backend API."
allowed-tools: Read, Glob, Grep
---

# Belake API Reference

This skill provides reference data for the Belake.ai backend API.

## Agent Fields — Import to API Mapping

| Import JSON Field | API Field | Type | Required | Notes |
|---|---|---|---|---|
| `name` | `name` | string | YES | Agent display name |
| `description` | `description` | string | YES | Agent description |
| `languageModelRef` → resolved | `languageModelId` | string | YES | MongoDB ObjectId at import time |
| `prompt` | `prompt` | string | YES | System prompt (min 10 chars) |
| `type` | `type` | enum | NO | DEFAULT, CUSTOM, INTERNAL, GENERIC |
| `score` | `score` | number | NO | 0-100 decimal |
| `isDraft` | `isDraft` | boolean | NO | Default: false |
| `departmentRefs` → resolved | `departmentsIds` | string[] | NO | MongoDB ObjectIds at import time |
| `toolRefs` → resolved | `tools` | string[] | NO | MongoDB ObjectIds at import time |
| `datasourceRef` → resolved | `datasourceId` | string | NO | MongoDB ObjectId at import time |
| `showSQLQuery` | `showSQLQuery` | boolean | NO | Default: false |
| `suggestedPrompts` | `suggestedPrompts` | array | NO | Each: {title, message} |
| `promptScore` | `promptScore` | object | NO | Auto-generated evaluation |

## Agent Types

| Type | Value | Use Case |
|---|---|---|
| Custom | `CUSTOM` | User-created agents (always use this for imports) |
| Default | `DEFAULT` | System-provided agents |
| Internal | `INTERNAL` | Internal system agents |
| Generic | `GENERIC` | Generic agents |

## Validation Rules

1. `name` and `description` cannot be empty strings
2. `prompt` must be at least 10 characters
3. `languageModelRef` must point to a valid key in `references.languageModels`
4. `departmentRefs` entries must point to valid keys in `references.departments`
5. `toolRefs` entries must point to valid keys in `references.tools`
6. `datasourceRef` must point to a valid key in `references.datasources`
7. `datasourceRef` and file references are mutually exclusive (files take priority)
8. `refId` must be unique across all agents and follow `agent-<kebab-case>` pattern
9. `score` must be between 0 and 100

## Suggested Prompts Best Practices

- Include 3-5 prompts per agent
- Title: Short (2-5 words), displayed as a button
- Message: Complete sentence the user would type
- Cover the agent's main use cases
- Mix simple and complex questions

## System Prompt Best Practices

A good system prompt should include:
1. **Role definition** — Who the agent is
2. **Context** — What domain/company it serves
3. **Constraints** — What it should NOT do
4. **Behavior guidelines** — Tone, format, language
5. **Output format** — How to structure responses

For the full API documentation, read: `${CLAUDE_PLUGIN_ROOT}/reference/api-reference.md`
