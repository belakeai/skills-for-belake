const fs = require("fs");
const path = require("path");

const root = process.env.CLAUDE_PLUGIN_ROOT;
if (!root) {
  process.exit(0);
}

const promptPath = path.join(root, "hooks", "system-prompt.md");
const prompt = fs.readFileSync(promptPath, "utf8");

const output = {
  hookSpecificOutput: {
    hookEventName: "SessionStart",
    additionalContext: prompt,
  },
};

process.stdout.write(JSON.stringify(output));
