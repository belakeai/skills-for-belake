# Contributing to Skills for Belake.ai

## Adding a New Skill

1. Create a directory under `skills/<skill-name>/`
2. Add a `SKILL.md` file with the required frontmatter:

```yaml
---
user-invocable: true
description: "What the skill does"
argument-hint: "<usage example>"
allowed-tools: Read, Write, Glob, Grep
context: fork
agent: belake-author
name: skill-name
---
```

3. Write the skill instructions in Markdown below the frontmatter.

## Adding a New Template

1. Create a JSON file in `templates/agents/<template-name>.json`
2. Follow the agent schema from `reference/belake-import.schema.json`
3. Use `{{company_name}}` as a placeholder for the client's company name
4. Include 3-5 suggested prompts
5. Write a detailed system prompt (> 100 characters)

## Modifying the Schema

1. Edit `reference/belake-import.schema.json`
2. Update `scripts/validate.js` to match
3. Update `skills/_reference/SKILL.md` with the new field documentation
4. Test with `node scripts/validate.js <test-file>`

## Testing

Run the validation script against example files:

```bash
node scripts/validate.js tests/import-example.json
```
