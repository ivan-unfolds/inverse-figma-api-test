# Plan: Integrate Token Resolver to Output Values and Names

## Current State Analysis

Currently, `index.js` has basic integration with `token-resolver.js`:
- Lines 69-108: The `formatHierarchicalOutput` function already uses the token resolver when `--resolve` or `--resolve-only` flags are present
- The resolver is used to resolve token references (e.g., `{pillow.core.dimension.0}`) to their actual values
- Current output shows either:
  - Original value only (no flags)
  - Original → Resolved (with `--resolve`)
  - Resolved only (with `--resolve-only`)

## Enhancement Plan

### 1. Improve Token Value Display
- The current implementation only resolves simple string values that look like references
- Need to handle all token values, including:
  - Direct values that aren't references
  - Composite values (objects)
  - Values with units

### 2. Display Token Names and Values Together
- Currently shows `key: value` where key is the token property name
- Should enhance to show the full token path/name alongside the resolved value
- Example: `spacing: {pillow.core.dimension.8}` → `spacing: pillow.core.dimension.8 (32px)`

### 3. Implementation Steps

#### Step 1: Enhance Token Resolution Logic
- Modify lines 85-97 to handle all token values, not just reference strings
- Use `getTokenInfo` method from token-resolver.js for richer information
- Handle composite values properly

#### Step 2: Update Display Format
- Change line 99 to show both token name and resolved value in a clearer format
- Add logic to extract token name from reference syntax
- Handle different display modes based on flags

#### Step 3: Add New Command Line Options (if needed)
- Consider adding `--show-names` flag for explicit name display
- Update help text to document the enhanced functionality

### 4. Expected Output Examples

Current output:
```
├── spacing: {pillow.core.dimension.8}
```

Enhanced output with `--resolve`:
```
├── spacing: pillow.core.dimension.8 → 32px
```

Or alternative format:
```
├── spacing: {pillow.core.dimension.8} (32px)
```

## Implementation Approach

1. First, I'll update the token resolution logic in `formatHierarchicalOutput` to:
   - Extract token names from reference syntax
   - Use the resolver for all values, not just references
   - Handle different value types appropriately

2. Then update the display format to show both names and values clearly

3. Test with different token types to ensure proper formatting

## Questions Before Implementation

1. Do you prefer the format `name → value` or `{reference} (value)`?
2. Should we always show the token name when available, or only with certain flags?
3. Should we handle composite values (like typography, border) specially?