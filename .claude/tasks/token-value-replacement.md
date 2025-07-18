# Token Value Replacement Investigation Plan

## Objective
Replace token names (e.g., "pillow.spacing.container.none") in the output of `index.js` with their actual values from the design system stored in the `tokens` directory.

## Background
- Current output shows token names like: `verticalPadding: pillow.spacing.container.none`
- Token definitions are stored in JSON files in the `tokens` directory
- Tokens reference each other using `{pillow.path.to.token}` syntax
- Token files are organized hierarchically and have cross-references

## Investigation Steps

### Phase 1: Understanding Token Resolution Requirements

1. **Analyze Token Structure**
   - Document the token reference patterns (e.g., `{pillow.core.dimension.0}`)
   - Map out the dependency graph between tokens
   - Identify any circular references
   - Understand the `$type` and `$value` properties

2. **Map Token Paths to File Locations**
   - Create a mapping of token paths to their JSON file locations
   - Example: `pillow.spacing.container.none` → `tokens/style/size.json`
   - Understand how the nested object structure maps to dot notation

3. **Test Manual Token Resolution**
   - Manually trace a few token values through their references
   - Example: `pillow.spacing.container.none` → `{pillow.core.dimension.0}` → `"0"`
   - Document the resolution steps needed

### Phase 2: Evaluate Style Dictionary

4. **Install and Configure Style Dictionary**
   - Install style-dictionary as a dependency
   - Create a basic configuration file
   - Test if it can parse the existing token files

5. **Test Style Dictionary's Resolution Capabilities**
   - Verify it can resolve token references
   - Check if it handles the `$type` and `$value` format
   - Test if it can output resolved values programmatically

6. **Explore Style Dictionary's API**
   - Investigate `dictionary.allTokens` or similar APIs
   - Test if we can query tokens by path (e.g., "pillow.spacing.container.none")
   - Check if it provides methods to get resolved values

### Phase 3: Implement Token Resolution

7. **Create Token Resolver Module**
   - Build a module that can:
     - Load all token files
     - Build a unified token dictionary
     - Resolve token references
     - Query tokens by dot-notation path

8. **Integration Approaches**
   - **Option A**: Use Style Dictionary to build a resolved token dictionary at startup
   - **Option B**: Create a custom resolver that parses JSON files and resolves references
   - **Option C**: Hybrid approach using Style Dictionary for parsing and custom code for querying

9. **Handle Edge Cases**
   - Mathematical expressions (e.g., `{pillow.core.dimension.base} * 6.25`)
   - Special values like "AUTO"
   - Missing or invalid token references
   - Type conversions (dimension → px values)

### Phase 4: Integrate with index.js

10. **Modify Output Generation**
    - Update `formatHierarchicalOutput` function
    - Add token resolution before displaying values
    - Maintain original token name for reference

11. **Output Format Options**
    - Show both: `verticalPadding: pillow.spacing.container.none (0px)`
    - Replace entirely: `verticalPadding: 0px`
    - Add a flag to control output format

### Phase 5: Testing and Validation

12. **Create Test Cases**
    - Simple direct values
    - Single-level references
    - Multi-level references
    - Mathematical expressions
    - Edge cases (AUTO, missing tokens)

13. **Performance Considerations**
    - Measure token resolution time
    - Consider caching resolved values
    - Optimize for large token sets

## Key Questions to Answer

1. Can Style Dictionary handle the current token format without modification?
2. Does Style Dictionary provide an API to query resolved tokens by path?
3. How are mathematical expressions in token values evaluated?
4. What's the best way to handle token paths that don't exist?
5. Should we resolve tokens on-demand or pre-build a resolved dictionary?

## Recommended First Steps

1. Install style-dictionary: `npm install style-dictionary`
2. Create a simple test script to load tokens with Style Dictionary
3. Test querying a few token values by their paths
4. Based on results, decide between Style Dictionary or custom implementation

## Success Criteria

- Token names in output are replaced with their resolved values
- All token references are correctly resolved (including nested references)
- Mathematical expressions are evaluated
- The solution is performant and maintainable
- Original token names are preserved for debugging (optional)

## Alternative Approaches

If Style Dictionary doesn't meet our needs:
1. Build a custom recursive resolver
2. Use a different token parsing library
3. Pre-process tokens into a flat, resolved structure

## Next Steps

After investigation, implement the chosen solution and update this document with:
- Chosen approach and rationale
- Implementation details
- Any discovered limitations or workarounds

## Implementation Details (Updated)

### Chosen Approach
After investigation, I chose to implement a **custom token resolver** rather than using Style Dictionary because:

1. Style Dictionary didn't easily parse our token format without additional configuration
2. Our tokens use the W3C Design Token format with `$value` and `$type` properties
3. We needed fine control over mathematical expression evaluation
4. The custom solution is lightweight and tailored to our specific needs

### Implementation Overview

1. **Token Loading**
   - Reads `$metadata.json` to get the correct token loading order
   - Loads and merges all token files in sequence
   - Caches the merged token structure for performance

2. **Token Resolution**
   - Supports simple references: `{pillow.core.dimension.0}`
   - Handles mathematical expressions:
     - Multiplication: `{pillow.core.dimension.base} * 100`
     - Division: `{pillow.core.size.SCALE} / 100`
   - Prevents circular references
   - Returns original value if reference cannot be resolved

3. **Value Formatting**
   - Automatically adds `px` suffix for dimension/spacing/sizing types
   - Preserves special values like "AUTO"
   - Formats decimal numbers appropriately

### Module API

```javascript
const resolver = createTokenResolver();

// Get resolved value
resolver.resolve('pillow.spacing.container.1x'); // Returns: "16px"

// Get detailed info
resolver.getTokenInfo('pillow.spacing.container.1x'); 
// Returns: {
//   original: "{pillow.core.dimension.100}",
//   resolved: "16",
//   formatted: "16px",
//   type: "spacing"
// }

// Check existence
resolver.exists('pillow.spacing.container.1x'); // Returns: true
```

### Next Steps
- Integrate with index.js to replace token names in output ✅
- Add configuration options for output format ✅
- Test with various Figma nodes ✅

## Review

### What Was Implemented

1. **Token Resolver Module (`token-resolver.js`)**
   - Loads and caches all design tokens from the `tokens` directory
   - Resolves token references recursively
   - Handles mathematical expressions (multiplication and division)
   - Formats values with appropriate units (e.g., adds `px` for dimensions)
   - Provides a clean API for token resolution

2. **Integration with `index.js`**
   - Added import for the token resolver module
   - Modified `formatHierarchicalOutput` to support token resolution
   - Added two new command-line options:
     - `--resolve`: Shows both original and resolved values (e.g., `pillow.spacing.container.1x → 16px`)
     - `--resolve-only`: Shows only resolved values (e.g., `16px`)

3. **Features Implemented**
   - ✅ Token reference resolution (e.g., `{pillow.core.dimension.100}` → `16`)
   - ✅ Mathematical expression evaluation (e.g., `{pillow.core.dimension.base} * 100` → `16`)
   - ✅ Type-aware formatting (adds `px` for dimension/spacing/sizing types)
   - ✅ Special value preservation (e.g., `AUTO` stays as `AUTO`)
   - ✅ Circular reference prevention
   - ✅ Graceful fallback for missing tokens

### How to Use

```bash
# Show token names only (original behavior)
node index.js <FIGMA_URL>

# Show token names with resolved values
node index.js <FIGMA_URL> --resolve

# Show only resolved values
node index.js <FIGMA_URL> --resolve-only

# Combine with debug flag
node index.js <FIGMA_URL> --resolve --debug
```

### Example Output

Without `--resolve`:
```
├── verticalPadding: pillow.spacing.container.none
├── horizontalPadding: pillow.spacing.container.1x
```

With `--resolve`:
```
├── verticalPadding: pillow.spacing.container.none → 0px
├── horizontalPadding: pillow.spacing.container.1x → 16px
```

With `--resolve-only`:
```
├── verticalPadding: 0px
├── horizontalPadding: 16px
```

### Technical Decisions

1. **Custom Resolver vs Style Dictionary**: Chose custom implementation for better control and simpler integration
2. **Caching**: Token files are loaded once and cached for performance
3. **Error Handling**: Missing tokens return null, preserving original values in output
4. **Formatting**: Automatic unit addition based on token type metadata

### Potential Improvements

1. Support for more mathematical operations (addition, subtraction)
2. Support for color manipulation functions
3. Configuration file for custom formatting rules
4. Export resolved tokens to different formats (CSS, JSON, etc.)
5. Performance optimization for very large token sets

The implementation successfully achieves the goal of replacing token names with their resolved values from the design system.