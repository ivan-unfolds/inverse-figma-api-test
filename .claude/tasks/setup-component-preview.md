# Setup Component Preview Environment

## Plan

### Goal
Create a minimal setup to preview generated React components in the browser using Vite for fast development experience.

### Steps

1. **Install Vite and React Dependencies**
   - Add Vite as dev dependency
   - Add React and React DOM
   - Add Vite React plugin
   - Add Tailwind CSS for styling

2. **Configure Vite**
   - Create `vite.config.js` with React plugin
   - Set up proper file resolution

3. **Setup Tailwind CSS**
   - Create `tailwind.config.js`
   - Create CSS file with Tailwind directives
   - Configure PostCSS if needed

4. **Create Preview Structure**
   - Create `src/` directory for components
   - Move generated components to `src/components/`
   - Create `index.html` entry point
   - Create `src/main.jsx` to mount React
   - Create `src/App.jsx` to showcase components

5. **Add Preview Scripts**
   - Add `dev` script to run Vite dev server
   - Add `build` script for production build
   - Add `preview` script to preview production build

### Implementation Details
- Use Vite for fast HMR and minimal config
- Keep it simple - no routing, just a single page showing components
- Include a component gallery layout to preview multiple components
- Add basic styling to showcase components properly

### Expected Outcome
- Run `npm run dev` to see components in browser
- Hot reload when components are updated
- Easy way to test generated components visually

Please review this plan before I proceed with the implementation.

## Review

### Completed Implementation

Successfully set up a minimal component preview environment with the following:

1. **Dependencies Installed**:
   - Vite for fast development server
   - React and React DOM
   - Tailwind CSS with PostCSS and Autoprefixer

2. **Configuration Files Created**:
   - `vite.config.js` - Configured with React plugin
   - `tailwind.config.js` - Set up to scan src files
   - `postcss.config.js` - Configured for Tailwind processing

3. **Project Structure**:
   ```
   src/
   ├── index.css          - Tailwind directives
   ├── main.jsx           - React entry point
   ├── App.jsx            - Component gallery
   └── components/
       └── Button.jsx     - Generated component (moved from root)
   ```

4. **Entry Files**:
   - `index.html` - Vite entry point
   - Component gallery in App.jsx showing Button variations

5. **NPM Scripts Updated**:
   - `npm run dev` - Start Vite dev server (was nodemon)
   - `npm run build` - Build for production
   - `npm run preview` - Preview production build
   - `npm run dev:api` - Run nodemon for API development
   - `npm start` - Still runs the Figma API script

### Usage

Run `npm run dev` to start the development server and view generated components at http://localhost:5173

The component gallery displays:
- Original disabled button state from Figma
- Enabled state variation
- Example with icon placeholders

All components use the extracted Token Studio values as Tailwind arbitrary values.