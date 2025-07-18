# Add Node ID to Output

## Plan

I need to modify the `formatHierarchicalOutput` function in `index.js` to display the node ID alongside the node name in the output.

### Current Behavior
Currently, line 72 displays:
```
${indent}${prefix} ${result.node.name} (${result.node.type})
```

### Proposed Change
Update line 72 to include the node ID:
```
${indent}${prefix} ${result.node.name} [${result.node.id}] (${result.node.type})
```

### Implementation Details
1. The node ID is already available in `result.node.id` (collected on line 41)
2. I'll format it in square brackets to clearly distinguish it from the name and type
3. The format will be: `NodeName [NodeID] (NodeType)`

### Files to Modify
- `index.js` - Update the `formatHierarchicalOutput` function

This is a simple, single-line change that will provide more detailed information in the output without breaking existing functionality.

## Review

Successfully updated the script to include node IDs in the output. The change was made to line 72 in the `formatHierarchicalOutput` function in `index.js`.

### Changes Made
- Modified the output format from `${result.node.name} (${result.node.type})` to `${result.node.name} [${result.node.id}] (${result.node.type})`
- Node IDs are now displayed in square brackets between the node name and type
- The change is minimal and maintains existing functionality while adding the requested information

### Testing
The script should now display output in the format:
```
├── NodeName [NodeID] (NodeType)
```

This provides users with the node ID information they need while keeping the output readable and well-formatted.