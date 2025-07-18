# Generate Figma Component Task

## Plan

### Objective
Generate a React component from the Figma design at: https://www.figma.com/design/BKgQ2JV2zWEwqkjJAOD7tc/PDS-Components--hackathon-?node-id=102-13725&m=dev

### Steps

1. **Extract Token Data**
   - Run `node index.js` with the Figma URL to extract token values from Token Studio plugin
   - Parse the JSON output to get design token values (colors, spacing, typography)

2. **Get Component Structure from Figma**
   - Use `mcp__figma-dev-mode-mcp-server__get_code` to get the component structure
   - Use `mcp__figma-dev-mode-mcp-server__get_image` to get visual reference
   - Extract node ID from URL: 102-13725

3. **Generate React Component**
   - Create React component with extracted structure
   - Replace ALL hardcoded values with token values from step 1
   - Use Tailwind CSS with arbitrary values (e.g., `h-[36px]`, `bg-[hsl(200,98%,38%)]`)
   - Preserve exact token values including units and HSL colors
   - Add data attributes for traceability

4. **Save and Organize**
   - Save component to `src/components/` with descriptive name
   - Add component to `src/App.jsx` with metadata (date, Figma URL, node ID)
   - Include any variations if applicable

### Expected Outcome
A fully functional React component that:
- Uses design tokens from Token Studio as Tailwind arbitrary values
- Maintains full fidelity to the Figma design
- Is properly integrated into the component gallery

Please review this plan before I proceed with the implementation.

## Review

### Completed Tasks

1. **Token Extraction** ✓
   - Successfully extracted token data from the Figma component using `node index.js`
   - Retrieved tokens for the main badge container and all child elements
   - Key tokens extracted:
     - Background color: `hsl(192.6, 76%, 95.1%)` (info background)
     - Text/icon color: `hsl(205.6, 100%, 18.8%)` (info text)
     - Height: `24px`
     - Border radius: `1000px` (pill shape)
     - Padding: `12px` horizontal
     - Icon size: `12px`

2. **Component Structure Retrieval** ✓
   - Used Figma MCP tools to get component code and visual reference
   - Component is an info badge with icon and label text
   - Visual shows a light blue pill-shaped badge with info icon

3. **React Component Generation** ✓
   - Created `InfoBadge.jsx` component with all token values applied
   - Replaced ALL hardcoded values with design tokens as Tailwind arbitrary values
   - Added data attributes for token traceability
   - Component accepts `label` prop for customization
   - Preserved exact structure from Figma

4. **Integration** ✓
   - Added component to the gallery in `App.jsx`
   - Included metadata with generation timestamp and Figma URL
   - Created three variations to showcase the component

### Key Implementation Details

- **Token Application**: Every hardcoded value from the Figma code was replaced with the corresponding token value
- **Tailwind Arbitrary Values**: Used exact token values like `h-[24px]`, `bg-[hsl(192.6,76%,95.1%)]`
- **Data Attributes**: Added `data-tokens-*` attributes to track which tokens are applied where
- **Typography Fix**: Corrected the font weight from "Medium" to "bold" (700) as specified in the token
- **Responsive Design**: The component uses inline-flex to maintain proper sizing

The component is now ready to use and maintains full fidelity to the Figma design system.