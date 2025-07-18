# Figma Tokens Studio Data Retriever

A simple Node.js tool to fetch Tokens Studio plugin data from specific Figma nodes via the REST API.

## Overview

This tool retrieves the `sharedPluginData` (including Tokens Studio token assignments) for any node in a Figma file using the Figma REST API. It's particularly useful for:

- Inspecting which design tokens are applied to specific components
- Building automation around token usage
- Debugging token assignments
- Extracting token data for documentation or migration purposes

## Prerequisites

- Node.js ≥ 18
- A Figma personal access token
- The file key and node ID from your Figma file

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your Figma token:
   ```
   FIGMA_TOKEN=your_personal_access_token_here
   ```

## Usage

### Option 1: Using a Figma URL (Recommended)

Simply copy the URL from Figma when selecting a node:

```bash
npm start "https://www.figma.com/design/BKgQ2JV2zWEwqkjJAOD7tc/MyFile?node-id=329-22856"
```

**Important:** Always wrap URLs in quotes. The `?` and `&` characters have special meaning in the shell and will cause errors without quotes.

### Option 2: Using File Key and Node ID

```bash
npm start <FILE_KEY> <NODE_ID>
```

Example:
```bash
npm start BKgQ2JV2zWEwqkjJAOD7tc 2315:3548
```

For development with auto-reload:
```bash
npm run dev "https://www.figma.com/design/BKgQ2JV2zWEwqkjJAOD7tc/MyFile?node-id=329-22856"
# or
npm run dev <FILE_KEY> <NODE_ID>
```

## Output

The tool displays:
- Node name and type
- Full sharedPluginData JSON
- Formatted list of applied tokens (if using Tokens Studio)

Example output:
```
🔍 Fetching node data...
File: BKgQ2JV2zWEwqkjJAOD7tc
Node: 2315:3548

✅ Found node: sidepanel
Type: FRAME

📦 Shared Plugin Data:
{
  "tokens": {
    "paddingBottom": "pillow.spacing.container.2_5x",
    "paddingTop": "pillow.spacing.container.2_5x",
    "itemSpacing": "pillow.spacing.container.auto",
    "horizontalPadding": "pillow.spacing.container.1_5x",
    "fill": "pillow.color.surface.default",
    "borderRight": "pillow.border.base.muted"
  }
}

🎨 Tokens Applied:
  paddingBottom: "pillow.spacing.container.2_5x"
  paddingTop: "pillow.spacing.container.2_5x"
  itemSpacing: "pillow.spacing.container.auto"
  horizontalPadding: "pillow.spacing.container.1_5x"
  fill: "pillow.color.surface.default"
  borderRight: "pillow.border.base.muted"
```

## How to Get a Node URL

1. In Figma, select the node you want to inspect
2. Right-click → "Copy link to selection"
3. Use the copied URL directly with this tool

The tool automatically extracts the file key and node ID from URLs like:
- `https://www.figma.com/design/ABC123/MyFile?node-id=2315-3548`
- `https://www.figma.com/file/ABC123/MyFile?node-id=2315%3A3548`

## Technical Details

- Uses the Figma API endpoint: `GET /v1/files/:key/nodes`
- Requests plugin data with the Tokens Studio plugin ID: `843461159747178978`
- Built with the lightweight `figma-api` package for minimal dependencies