# Task: Display Token Studio Values Alongside Generated Components

## Plan

### Objective
Update the component generation process to display the Token Studio values (output from `index.js`) alongside each generated React component in the App.jsx gallery.

### Current State
- Components are displayed in App.jsx with basic metadata (generation date, Figma URL)
- Token values are extracted via `index.js` but not displayed in the UI
- Components use token values as Tailwind arbitrary values with data attributes

### Proposed Changes

1. **Update App.jsx Structure**
   - For each component section, add a collapsible "Token Values" panel
   - Display the JSON output from `index.js` in a formatted, readable way
   - Use syntax highlighting for better readability
   - Include both the raw token values and their usage in the component

2. **Create Token Display Component**
   - Build a reusable `TokenDisplay` component to show token data
   - Features:
     - Formatted JSON display with proper indentation
     - Collapsible sections for better organization
     - Copy-to-clipboard functionality for token values
     - Search/filter capability for finding specific tokens

3. **Update Component Generation Process**
   - When generating a new component, store the token data alongside it
   - Options for storing token data:
     a. As a comment block in the component file
     b. As a separate `.tokens.json` file next to each component
     c. As an exported constant in the component file
   - Recommended: Option C - export token data as a constant for easy import

4. **Implementation Details**
   - Modify each component file to export its token data:
     ```jsx
     export const tokenData = {
       // Output from index.js for this component
     };
     ```
   - Update App.jsx to import and display token data for each component
   - Add styling to make token display visually distinct but complementary

### Benefits
- Developers can see exactly which design tokens were used
- Easy reference for token names and values
- Helps maintain design system consistency
- Useful for debugging and documentation

### Questions for Developer
1. Would you prefer the token data to be always visible or in a collapsible panel?
2. Should we include a search/filter feature for the token values?
3. Do you want the raw JSON or a more formatted table view?
4. Should we add copy-to-clipboard functionality for individual token values?

Please review this plan and let me know if you'd like any adjustments before I proceed with implementation.