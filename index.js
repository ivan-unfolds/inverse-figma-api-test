import "dotenv/config";
import * as Figma from "figma-api";
import { createTokenResolver } from "./token-resolver.js";

const api = new Figma.Api({ personalAccessToken: process.env.FIGMA_TOKEN });

// Parse command line arguments
const allArgs = process.argv.slice(2);
// Filter out flags to get positional arguments only
const args = allArgs.filter(arg => !arg.startsWith('--'));
const PLUGIN_ID = "843461159747178978"; // Tokens Studio plugin ID

// Recursive function to collect tokens from a node and its children
function processNodeForTokens(node, results = [], path = [], depth = 0) {
  const currentPath = [...path, node.name];
  
  // Check if this node has tokens
  let hasTokens = false;
  const nodeTokens = {};
  
  if (node.sharedPluginData && node.sharedPluginData.tokens) {
    hasTokens = true;
    Object.assign(nodeTokens, node.sharedPluginData.tokens);
  }
  
  if (node.pluginData && node.pluginData[PLUGIN_ID]) {
    hasTokens = true;
    try {
      const pluginData = JSON.parse(node.pluginData[PLUGIN_ID]);
      if (pluginData.tokens) {
        Object.assign(nodeTokens, pluginData.tokens);
      }
    } catch (e) {
      // Ignore parsing errors
    }
  }
  
  // If this node has tokens, add it to results
  if (hasTokens) {
    results.push({
      node: {
        name: node.name,
        type: node.type,
        id: node.id
      },
      path: currentPath,
      depth: depth,
      tokens: nodeTokens
    });
  }
  
  // Process children recursively
  if (node.children && node.children.length > 0) {
    node.children.forEach(child => {
      processNodeForTokens(child, results, currentPath, depth + 1);
    });
  }
  
  return results;
}

// Function to format hierarchical token output
function formatHierarchicalOutput(tokenResults, options = {}) {
  if (tokenResults.length === 0) {
    return "❌ No tokens found in this node or its children";
  }
  
  // Initialize token resolver if we're showing resolved values
  const resolver = options.showResolved ? createTokenResolver() : null;
  
  let output = `\n🎨 Tokens Found in ${tokenResults.length} node(s):\n\n`;
  
  tokenResults.forEach((result, index) => {
    const indent = "  ".repeat(result.depth);
    const isLast = index === tokenResults.length - 1;
    const prefix = isLast ? "└──" : "├──";
    
    output += `${indent}${prefix} ${result.node.name} [${result.node.id}] (${result.node.type})\n`;
    
    Object.entries(result.tokens).forEach(([key, value]) => {
      const tokenIndent = "  ".repeat(result.depth + 1);
      let displayValue = value;
      
      // If showResolved is true, try to resolve token values
      if (options.showResolved && resolver && typeof value === 'string') {
        // Strip surrounding quotes if they exist
        let cleanValue = value;
        if (value.startsWith('"') && value.endsWith('"')) {
          cleanValue = value.slice(1, -1);
        }
        
        const resolved = resolver.resolve(cleanValue);
        if (resolved !== null && resolved !== cleanValue) {
          // Show both original and resolved value
          displayValue = options.resolvedOnly ? resolved : `${value} → ${resolved}`;
        }
      }
      
      output += `${tokenIndent}├── ${key}: ${displayValue}\n`;
    });
    
    if (index < tokenResults.length - 1) {
      output += "\n";
    }
  });
  
  return output;
}

// Function to format JSON output with resolved token values
function formatJSONOutput(tokenResults) {
  const resolver = createTokenResolver();
  const result = {};
  
  tokenResults.forEach((item) => {
    const nodeId = item.node.id;
    const tokens = {};
    
    // Process each token and resolve its value
    Object.entries(item.tokens).forEach(([key, value]) => {
      let tokenName = value;
      let resolvedValue = value;
      
      // Strip surrounding quotes if they exist
      if (typeof value === 'string' && value.startsWith('"') && value.endsWith('"')) {
        tokenName = value.slice(1, -1);
      }
      
      // Try to resolve the token value
      if (typeof tokenName === 'string') {
        const resolved = resolver.resolve(tokenName);
        if (resolved !== null) {
          resolvedValue = resolved;
        }
      }
      
      tokens[key] = {
        name: tokenName,
        value: resolvedValue
      };
    });
    
    result[nodeId] = {
      name: item.node.name,
      type: item.node.type,
      tokens: tokens
    };
  });
  
  return result;
}

let FILE_KEY, NODE_ID;

// Check if we have any arguments
if (args.length === 0) {
  console.error("Usage:");
  console.error("  node index.js <FIGMA_URL>");
  console.error("  node index.js <FILE_KEY> <NODE_ID>");
  console.error("\nExamples:");
  console.error("  node index.js https://www.figma.com/design/BKgQ2JV2zWEwqkjJAOD7tc/MyFile?node-id=329-22856");
  console.error("  node index.js BKgQ2JV2zWEwqkjJAOD7tc 2315:3545");
  console.error("\nNote: URLs with & characters should be quoted to avoid shell interpretation");
  console.error("\nOptions:");
  console.error("  --debug       Show raw plugin data in addition to hierarchical token output");
  console.error("  --resolve     Show resolved token values (original → resolved)");
  console.error("  --resolve-only Show only resolved token values");
  console.error("  --json        Output as JSON format with node ID mapping");
  process.exit(1);
}

// Try to reconstruct URL if it was split by shell (due to unquoted &)
let urlString = args[0];
if (args.length > 1 && args[0].startsWith('http') && !args[1].includes(':')) {
  // Likely a URL that got split at & character
  // Find the argument that contains node-id
  const nodeIdArg = args.find(arg => arg.includes('node-id='));
  if (nodeIdArg) {
    urlString = args[0].split('?')[0] + '?' + nodeIdArg;
  }
}

// Check if input is a URL
if (urlString.startsWith('http')) {
  try {
    const url = new URL(urlString);
    
    // Extract file key from path (supports both /file/ and /design/ URLs)
    const pathMatch = url.pathname.match(/\/(file|design)\/([a-zA-Z0-9]+)/);
    if (!pathMatch) {
      throw new Error("Could not extract file key from URL");
    }
    FILE_KEY = pathMatch[2];
    
    // Extract node ID from query parameters
    const nodeIdParam = url.searchParams.get('node-id');
    if (!nodeIdParam) {
      throw new Error("No node-id found in URL");
    }
    
    // Decode the node ID (it's usually URL encoded)
    NODE_ID = decodeURIComponent(nodeIdParam).replace('-', ':');
    
  } catch (error) {
    console.error("❌ Error parsing Figma URL:", error.message);
    console.error("Make sure the URL includes a node-id parameter");
    console.error("\nTip: If your URL contains & characters, wrap it in quotes");
    process.exit(1);
  }
} else if (args.length === 2) {
  // Traditional format with file key and node ID as separate arguments
  FILE_KEY = args[0];
  NODE_ID = args[1];
} else {
  console.error("❌ Error: Invalid arguments");
  console.error("Usage: node index.js <FILE_KEY> <NODE_ID>");
  console.error("   or: node index.js <FIGMA_URL>");
  process.exit(1);
}

(async () => {
  try {
    // Only show progress messages if not in JSON mode
    const isJsonMode = process.argv.includes('--json');
    
    if (!isJsonMode) {
      console.log(`\n🔍 Fetching node data...`);
      console.log(`File: ${FILE_KEY}`);
      console.log(`Node: ${NODE_ID}\n`);
    }
    
    // Fetch the specific node and all its children
    const response = await api.getFileNodes(
      { file_key: FILE_KEY },
      { 
        ids: NODE_ID,
        plugin_data: `${PLUGIN_ID},shared`
        // Not setting depth parameter returns all children recursively
      }
    );
    
    if (response.nodes && response.nodes[NODE_ID]) {
      const nodeData = response.nodes[NODE_ID];
      const node = nodeData.document;
      
      if (!isJsonMode) {
        console.log(`✅ Found node: ${node.name}`);
        console.log(`Type: ${node.type}`);
      }
      
      // Process the node and all its children for tokens
      const tokenResults = processNodeForTokens(node);
      
      // Check if JSON output is requested
      if (process.argv.includes('--json')) {
        const jsonOutput = formatJSONOutput(tokenResults);
        console.log(JSON.stringify(jsonOutput, null, 2));
      } else {
        // Determine output options based on command line flags
        const outputOptions = {
          showResolved: process.argv.includes('--resolve') || process.argv.includes('--resolve-only'),
          resolvedOnly: process.argv.includes('--resolve-only')
        };
        
        // Display hierarchical token output
        console.log(formatHierarchicalOutput(tokenResults, outputOptions));
      }
      
      // Also show raw plugin data if requested (for debugging)
      if (process.argv.includes('--debug')) {
        console.log(`\n📦 Raw Shared Plugin Data:`);
        console.log(JSON.stringify(node.sharedPluginData, null, 2));
        
        if (node.pluginData) {
          console.log(`\n📦 Raw Plugin Data:`);
          console.log(JSON.stringify(node.pluginData, null, 2));
        }
      }
      
    } else {
      console.error(`❌ Node ${NODE_ID} not found`);
    }
    
  } catch (error) {
    console.error("❌ Error:", error.message);
    
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", JSON.stringify(error.response.data, null, 2));
    }
    
    process.exit(1);
  }
})();