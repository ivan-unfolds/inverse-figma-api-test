# Recursive Token Extraction Task

## Objective
Extend the existing script to recursively extract tokens studio token assignments from a node and all its children, not just the specified node.

## Current Functionality Analysis
The current script (`index.js`) does the following:
1. Accepts Figma URL or file key + node ID as input
2. Fetches a specific node using `api.getFileNodes()` 
3. Extracts and displays `sharedPluginData` and `pluginData` from that single node
4. Specifically looks for tokens in `sharedPluginData.tokens`

## Proposed Changes

### 1. Modify API Call to Include Children
- Keep using `getFileNodes()` but **remove the depth parameter** (or don't set it)
- According to Figma API docs: "Not setting this parameter returns all nodes" - which means all children recursively
- This is much more efficient than getting the entire file

### 2. Implement Recursive Node Processing
- Create a recursive function `processNodeForTokens(node, results, path, depth)` that:
  - Extracts tokens from the current node
  - Recursively processes all child nodes in `node.children`
  - Builds a hierarchical structure of found tokens

### 3. Enhanced Output Format
- Display tokens organized by node hierarchy
- Show node path/breadcrumb for each token assignment
- Include node type and name for better context

## Implementation Plan

1. **Modify existing API call**: Remove any depth restriction from `getFileNodes()`
2. **Create helper functions**:
   - `processNodeForTokens(node, results, path, depth)` - recursive token collection
   - `formatHierarchicalOutput(tokenResults)` - enhanced formatting
3. **Update main execution logic** to process the returned node tree recursively
4. **Maintain backward compatibility** with existing command line interface

## Expected Behavior
- Input: Same as before (Figma URL or file key + node ID)
- API call: `getFileNodes()` without depth parameter → returns the node + all its children
- Processing: Recursively walk through `node.children` to find all tokens
- Output: Hierarchical display showing tokens found in the specified node and all its descendants

## Reasoning
This approach is much more efficient than getting the entire file, since we only fetch the specific node subtree we care about. The Figma API is designed exactly for this use case with the depth parameter.

---

## Review

### Implementation Completed

The script has been successfully extended to recursively extract tokens from a node and all its children. Here's what was implemented:

### Changes Made

1. **Modified API Call**: Removed any depth restrictions from `getFileNodes()` so it returns all children recursively
2. **Added `processNodeForTokens()` Function**: 
   - Recursively traverses the node tree
   - Extracts tokens from both `sharedPluginData.tokens` and `pluginData[PLUGIN_ID]` 
   - Builds a structured result with node info, path, depth, and tokens
3. **Added `formatHierarchicalOutput()` Function**:
   - Formats results in a tree-like structure showing hierarchy
   - Displays node names, types, and their token assignments
   - Uses visual tree characters (├── └──) for clear hierarchy
4. **Updated Main Logic**: 
   - Calls `processNodeForTokens()` on the root node
   - Uses `formatHierarchicalOutput()` to display results
   - Added `--debug` flag to show raw plugin data if needed

### Key Features

- **Recursive Processing**: Finds tokens in the specified node and all its descendants
- **Hierarchical Display**: Shows the tree structure with proper indentation
- **Multiple Token Sources**: Handles both `sharedPluginData.tokens` and `pluginData[PLUGIN_ID].tokens`
- **Backward Compatibility**: Same command-line interface as before
- **Debug Mode**: Optional `--debug` flag to see raw plugin data

### Output Format

The new output shows:
```
🎨 Tokens Found in X node(s):

├── Node Name (NODE_TYPE)
│   ├── tokenProperty: {token.value}
│   └── anotherProperty: {another.token}
└── Child Node (NODE_TYPE)
    └── childProperty: {child.token}
```

### Testing Recommendations

The script maintains the same interface:
- `node index.js <FIGMA_URL>`
- `node index.js <FILE_KEY> <NODE_ID>`
- `node index.js <FILE_KEY> <NODE_ID> --debug`

The implementation efficiently leverages the Figma API's built-in recursive fetching capability, avoiding the need to make multiple API calls while providing comprehensive token extraction across the entire node hierarchy.