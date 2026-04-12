# Setup Guide

## Prerequisites

- [Claude Code](https://claude.ai/claude-code) CLI installed
- Node.js 18+ (for validation scripts)

## Installation

### Option 1: Install from GitHub

```bash
claude plugin install belakeai/skills-for-belake
```

### Option 2: Install Locally (Development)

```bash
git clone https://github.com/belakeai/skills-for-belake.git
cd skills-for-belake
claude plugin install ./
```

## Your First Implementation

### Step 1: Create an Agent

Start a Claude Code session and type:

```
@belake:create-agent I need a customer support agent for a SaaS company called TechFlow that handles billing, technical issues, and account management
```

The skill will ask you where to save the file, then generate a complete agent definition.

### Step 2: Add More Agents

```
@belake:create-agent Add a sales assistant that qualifies leads and answers pricing questions
```

The skill detects the existing file and appends the new agent.

### Step 3: Use Templates for Common Agents

```
@belake:use-template it-helpdesk
```

### Step 4: Review Your Agents

```
@belake:list-agents
```

### Step 5: Edit if Needed

```
@belake:edit-agent Make the customer support agent's prompt more formal and add Portuguese language support
```

### Step 6: Validate

```
@belake:validate
```

### Step 7: Export

```
@belake:export
```

### Step 8: Import into Belake.ai

1. Log into your Belake.ai instance
2. Go to **Settings > Import**
3. Upload the `.belake.json` file
4. Map references (language models, departments, tools) to your instance's real resources
5. Confirm the import

## Workflow Tips

- **Start with templates** for common agent types, then customize
- **Always validate** before exporting
- **One file per client** — keep implementation packages separate
- **Use meaningful names** — agent names should clearly describe their purpose
- **Write detailed prompts** — the system prompt is the most important part of an agent
