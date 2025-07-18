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

This repository generates React components from Figma designs, with a focus on extracting and utilizing design tokens from the Token Studio plugin. The main workflow involves:

1. Extracting design token values (colors, spacing, typography) from Figma components using the REST API
2. Generating React components that use these tokens as Tailwind CSS arbitrary values
3. Ensuring the generated code maintains full fidelity to the design system

It's a lightweight tool with no build process, designed for rapid Figma-to-code generation that preserves design system integrity.

## Architecture & Implementation Notes

### Project Structure

- **index.js** - Main entry point for extracting Figma token data
- **src/components/** - All generated components from Figma
- **src/App.jsx** - Component gallery displaying all generated components with metadata
- **src/main.jsx** - React app entry point
- **.claude/tasks/** - Task planning and review documentation

### Key Dependencies

- **figma-api** (v2.0.2-beta) - Lightweight Figma REST API wrapper
- **dotenv** - For managing API tokens and file keys

### Environment Variables Required

Create a `.env` file with:

- `FIGMA_PERSONAL_ACCESS_TOKEN` - Your Figma personal access token

## Common Development Commands

```bash
# Install dependencies
npm install

# View components in browser
npm run dev              # Start Vite dev server at http://localhost:5173

# Extract Figma token data
npm start                # Run index.js once
npm run dev:api          # Run with nodemon for auto-reload

# Build for production
npm run build            # Build optimized production bundle
npm run preview          # Preview production build
```

## Development Philosophy

This project prioritizes simplicity and speed over production quality. It's meant for quick validation and experimentation with the Figma API's plugin data retrieval capabilities.

## Figma to Code Generation Process

When asked to generate code from a Figma design:

1. Run `node index.js <figma-url> --json` to extract token values from Token Studio plugin
2. Use ONLY these Figma MCP tools (other tools return empty data):
   - `get_code` for component structure
   - `get_image` for visual reference
3. Generate React component with Tailwind CSS:
   - **CRITICAL**: Replace ALL hardcoded values from get_code with token values from index.js
   - Use Tailwind arbitrary values with exact token values (e.g., `h-[36px]`, `bg-[hsl(200,98%,38%)]`)
   - Token values must be used as-is, including HSL colors and px units
   - Preserve original node structure and hierarchy from get_code
   - Include data attributes with node IDs and token names for traceability

4. Save and organize the generated component:
   - Save to `src/components/` with a descriptive name (e.g., `Button.jsx`, `Card.jsx`)
   - Add the component to `src/App.jsx` with metadata:
     - Create a new section with title including generation date/time
     - Include the Figma URL and node ID as comments
     - Show multiple variations of the component if applicable
   - Example section format:
     ```jsx
     {/* Generated: 2025-07-18 15:45:00 */}
     {/* Figma: https://www.figma.com/design/...?node-id=88-2402 */}
     <section className="mb-12">
       <h2 className="text-2xl font-semibold text-gray-800 mb-4">
         Button Component - Generated 2025-07-18 15:45
       </h2>
       <div className="bg-white rounded-lg shadow-md p-6">
         <Button />
       </div>
     </section>
     ```

**MOST IMPORTANT**: The primary goal is to use token values from index.js as Tailwind arbitrary values, replacing any hardcoded values in the get_code output. This ensures the component uses the design system tokens properly.
