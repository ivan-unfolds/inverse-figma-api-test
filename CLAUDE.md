# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Plan and Review

Before you start working, write a plan to `.claude/tasks/TASK_NAME.md`.  
The plan should be a detailed description of the changes you will make and the reasoning behind them.

When unsure about implementation details, ALWAYS ask the developer. Do not make assumptions about business logic, user requirements, or architectural decisions.

If you need more information before making the plans, please ask the developer all the questions you need.

Once you have written the plan, **stop and ask me to review it**.  
Do not continue until I have reviewed and approved the plan.

After I have approved the plan, continue with the work.  
You may update the plan as you work.

Once you are done with your work, append a **review** to the same file.  
The review should be a detailed description of the changes you made and the reasoning behind them.  
It should also serve to help me perform the final code review.

If I ask you to start working on a new task during our session, then create a separate

`.claude/tasks/TASK_NAME.md` file for the new task and repeat the process.

## Rules

- Always follow the plan and review process.

## Project Overview

This is a minimal Node.js sandbox for testing Figma's REST API capability to retrieve plugin data (`pluginData` and `sharedPluginData`) that was written by Figma plugins. It's intentionally a "quick-and-dirty" playground with no build process or testing framework.

## Common Development Commands

```bash
# Install dependencies
npm install

# Run the script (once index.js exists)
npm start
# or with nodemon for auto-reload
npx nodemon index.js

# No test, lint, or build commands configured
```

## Architecture & Implementation Notes

### Project Structure

- **index.js** - Main entry point

### Key Dependencies

- **figma-api** (v2.0.2-beta) - Lightweight Figma REST API wrapper
- **dotenv** - For managing API tokens and file keys

### Environment Variables Required

Create a `.env` file with:

- `FIGMA_PERSONAL_ACCESS_TOKEN` - Your Figma personal access token

## Development Philosophy

This project prioritizes simplicity and speed over production quality. It's meant for quick validation and experimentation with the Figma API's plugin data retrieval capabilities.
