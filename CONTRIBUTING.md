# Contributing

## Skill Structure

Each skill is a directory with a `SKILL.md` file:

```
skills/
├── create-agent/
│   └── SKILL.md           # Required: main skill file
├── edit-agent/
│   └── SKILL.md           # Required: main skill file
├── _project-context/
│   └── SKILL.md           # Internal: shared project context
└── _reference/
    └── SKILL.md           # Internal: API reference data
```

Supporting directories:

```
templates/agents/          Pre-built agent JSON templates
reference/                 JSON schema and API docs
agents/                    Sub-agent definitions (Claude Code)
hooks/                     Session hooks (Claude Code)
```

## SKILL.md Format

```yaml
---
name: my-skill
description: |
  What this skill does and when to use it.
  Include relevant keywords so agents know when to activate.
allowed-tools: Read, Write, Glob, Grep
---

# My Skill

Content, examples, and commands here.
```

## Adding New Skills

1. Create `skills/<skill-name>/SKILL.md`
2. Write a clear description of when to use the skill
3. Include practical, working examples
4. Add any helper scripts or configs the skill needs
5. Update the **Available Skills** table in `README.md`
6. Test the skill end-to-end before submitting

## Adding a New Template

1. Create a JSON file in `templates/agents/<template-name>.json`
2. Follow the agent schema from `reference/belake-import.schema.json`
3. Use `{{company_name}}` as a placeholder for the client's company name
4. Include 3-5 suggested prompts
5. Write a detailed system prompt (> 100 characters)

## Installation Syntax

Skills from this repo are installed via:

```bash
# All skills
npx skills add belakeai/skills-for-belake

# Single skill
npx skills add belakeai/skills-for-belake@<skill-name>
```

## Cross-Referencing

If your skill relates to other skills in this repo, reference them:

```markdown
## Related Skills

\`\`\`bash
npx skills add belakeai/skills-for-belake@related-skill
\`\`\`
```

## Guidelines

- **Practical over theoretical** — every skill should encode a real workflow, not abstract instructions.
- **Opinionated defaults** — pick sensible defaults so the skill works out of the box.
- **Clear triggers** — describe exactly when an agent should activate this skill.
- **Portable** — skills should work across Claude Code, Cursor, and other compatible agents.
- **Always ask for file destination** — never assume where to save `.belake.json` files.

## Testing

Run the validation script against example files:

```bash
node scripts/validate.js tests/import-example.json
```

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
