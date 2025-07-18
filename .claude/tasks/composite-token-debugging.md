# Debugging Plan: [object Object] Token Resolution Issue

## Problem Statement
When using `--resolve` flag, some tokens are displaying as `[object Object]` instead of their actual values. Example:
```
├── border: "pillow.border.action.transparent" → [object Object]
```

## Hypothesis
The issue likely stems from composite/shorthand tokens that contain multiple properties (e.g., border tokens might have width, style, and color). When these resolve to objects instead of simple values, they're being stringified incorrectly.

## Investigation Plan

### Phase 1: Understand Token Structure

1. **Examine Border Token Files**
   - Check `tokens/style/border.json` for structure
   - Look for tokens referenced like `pillow.border.action.transparent`
   - Document the structure of composite tokens

2. **Trace Token Resolution**
   - Follow `pillow.border.action.transparent` through all references
   - Check if it references other composite tokens
   - Document the final resolved structure

3. **Identify All Composite Token Types**
   - Search for other tokens that might be composite (typography, shadow, etc.)
   - Create a list of token types that return objects

### Phase 2: Debug Current Resolution

4. **Add Debug Logging**
   - Add console logs to `token-resolver.js` to see what's being returned
   - Log the type and structure of resolved values
   - Identify when objects are returned vs strings

5. **Test Specific Problem Tokens**
   - Create a test script focusing on `pillow.border.action.transparent`
   - Examine the exact structure being returned
   - Test other potentially composite tokens

### Phase 3: Understand Expected Format

6. **Research Token Standards**
   - Check W3C Design Token Format for composite tokens
   - Understand how border shorthand should be formatted
   - Research CSS shorthand property syntax

7. **Analyze Figma's Expectations**
   - Check how Figma displays these tokens
   - Understand what format would be most useful

### Phase 4: Implement Solution

8. **Design Formatting Strategy**
   - Decide how to format different composite types:
     - Border: `{width} {style} {color}` (e.g., "1px solid #000")
     - Typography: Multiple properties or single line?
     - Shadow: CSS box-shadow syntax?

9. **Update Token Resolver**
   - Add logic to detect composite tokens
   - Implement formatters for each composite type
   - Handle nested object resolution

10. **Update Display Logic**
    - Ensure `formatHierarchicalOutput` handles formatted composite values
    - Test with all token types

### Phase 5: Testing

11. **Create Comprehensive Tests**
    - Test all composite token types
    - Test nested composite tokens
    - Test edge cases (missing properties, etc.)

12. **Verify Output**
    - Run against real Figma data
    - Ensure all tokens display useful values
    - Check both `--resolve` and `--resolve-only` modes

## Key Questions to Answer

1. What is the exact structure of `pillow.border.action.transparent`?
2. Are there standard formats for composite design tokens?
3. What other token types return objects?
4. How should we format each composite type for maximum utility?
5. Should we support custom formatting options?

## Success Criteria

- All tokens display meaningful values (no `[object Object]`)
- Composite tokens are formatted in a useful, standard way
- The solution handles all types of composite tokens
- Border tokens show as CSS-like values (e.g., "1px solid transparent")
- Typography tokens show relevant properties
- The solution is extensible for future composite types

## Potential Challenges

1. **Recursive Composites**: Composite tokens that reference other composites
2. **Missing Properties**: Composite tokens with optional properties
3. **Format Conflicts**: Different use cases might need different formats
4. **Performance**: Deep object resolution might be slow

## Investigation Results

### Findings

1. **Composite Token Structure**: Border tokens like `pillow.border.action.transparent` have object values:
   ```json
   {
     "color": "{pillow.color.border.transparent}",
     "width": "{pillow.border-width.base.s}",
     "style": "solid"
   }
   ```

2. **Issue Identified**: 
   - The token resolver returns objects for composite tokens
   - These objects still contain unresolved references (e.g., `{pillow.color.border.transparent}`)
   - The `formatValue` function doesn't handle objects, resulting in `[object Object]`

3. **Affected Token Types**:
   - `border`: Has color, width, style properties
   - `typography`: Has fontFamily, fontWeight, fontSize, lineHeight properties
   - `boxShadow`: Has x, y, blur, spread, color, type properties

4. **Required Changes**:
   - Recursively resolve references within composite objects
   - Format composite objects into useful string representations

## Solution Implementation

### Changes Made

1. **Updated `resolveTokenValue` function** in `token-resolver.js`:
   - Now detects objects (composite tokens) and recursively resolves references within each property
   - Handles nested token references like `{pillow.color.border.transparent}` inside composite objects

2. **Added `formatCompositeValue` function**:
   - Formats different composite token types into useful strings:
     - **Border**: `{width} {style} {color}` (e.g., "1px solid #000000")
     - **Typography**: `{fontSize}/{lineHeight} {fontWeight} {fontFamily}` (e.g., "12px/130% 700 Manrope")
     - **Box Shadow**: CSS syntax including inset support (e.g., "inset 0px 0px 0px 2px hsl(200, 98%, 38%)")

3. **Updated `formatValue` function**:
   - Now checks for objects first and delegates to `formatCompositeValue`
   - Maintains backward compatibility for simple values

### Results

Before fix:
```
├── border: "pillow.border.action.transparent" → [object Object]
```

After fix:
```
├── border: "pillow.border.action.transparent" → 1 solid hsl(0, 0%, 10.6%)
```

### Testing Results

Successfully tested with:
- Border tokens: ✅ Formatted as CSS shorthand
- Typography tokens: ✅ Formatted with all properties
- Box shadow tokens: ✅ Formatted as CSS box-shadow with inset support
- Simple tokens: ✅ Still work as before (e.g., "16px" for dimensions)

The solution properly handles all composite token types and provides useful, CSS-compatible output formats.