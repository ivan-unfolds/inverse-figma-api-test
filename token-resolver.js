import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Cache for loaded tokens
let cachedTokens = null;

// Load all token files
function loadAllTokenFiles() {
  if (cachedTokens) return cachedTokens;
  
  const tokenDir = join(__dirname, 'tokens');
  const tokens = {};
  
  // Get metadata to understand the token set order
  const metadata = JSON.parse(readFileSync(join(tokenDir, '$metadata.json'), 'utf8'));
  
  // Load each token file in order
  metadata.tokenSetOrder.forEach(tokenSet => {
    const filePath = join(tokenDir, `${tokenSet}.json`);
    try {
      const content = JSON.parse(readFileSync(filePath, 'utf8'));
      deepMerge(tokens, content);
    } catch (e) {
      console.error(`Failed to load token set ${tokenSet}:`, e.message);
    }
  });
  
  cachedTokens = tokens;
  return tokens;
}

// Deep merge helper
function deepMerge(target, source) {
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// Get a token by dot-notation path
function getTokenByPath(tokens, path) {
  const parts = path.split('.');
  let current = tokens;
  
  for (const part of parts) {
    if (!current || typeof current !== 'object') return null;
    current = current[part];
  }
  
  return current;
}

// Resolve token references to actual values
function resolveTokenValue(tokens, value, visited = new Set()) {
  // If it's an object (composite token), resolve each property
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
    const resolvedObject = {};
    for (const [key, val] of Object.entries(value)) {
      resolvedObject[key] = resolveTokenValue(tokens, val, visited);
    }
    return resolvedObject;
  }
  
  // If not a string, return as is
  if (typeof value !== 'string') return value;
  
  // Handle special values
  if (value === 'AUTO') return value;
  
  // Check if it's a simple reference like {pillow.core.dimension.0}
  const refMatch = value.match(/^\{([^}]+)\}$/);
  if (refMatch) {
    const refPath = refMatch[1];
    
    // Check for circular references
    if (visited.has(refPath)) {
      return value; // Return original on circular reference
    }
    
    visited.add(refPath);
    
    const refToken = getTokenByPath(tokens, refPath);
    if (!refToken) {
      return value; // Return original if reference not found
    }
    
    // Recursively resolve the referenced token's value
    const refValue = refToken.$value !== undefined ? refToken.$value : refToken;
    return resolveTokenValue(tokens, refValue, new Set(visited));
  }
  
  // Handle multiplication: {ref} * number
  const multiplyMatch = value.match(/^\{([^}]+)\}\s*\*\s*(\d+(?:\.\d+)?)$/);
  if (multiplyMatch) {
    const refPath = multiplyMatch[1];
    const multiplier = parseFloat(multiplyMatch[2]);
    
    const refToken = getTokenByPath(tokens, refPath);
    if (!refToken) {
      return value; // Return original if reference not found
    }
    
    const baseValue = resolveTokenValue(tokens, refToken.$value || refToken, new Set(visited));
    const numericBase = parseFloat(baseValue);
    
    if (!isNaN(numericBase)) {
      const result = numericBase * multiplier;
      // Return as integer if it's a whole number, otherwise with decimals
      return result % 1 === 0 ? result.toString() : result.toFixed(2);
    }
  }
  
  // Handle division: {ref} / number
  const divideMatch = value.match(/^\{([^}]+)\}\s*\/\s*(\d+(?:\.\d+)?)$/);
  if (divideMatch) {
    const refPath = divideMatch[1];
    const divisor = parseFloat(divideMatch[2]);
    
    const refToken = getTokenByPath(tokens, refPath);
    if (!refToken) {
      return value; // Return original if reference not found
    }
    
    const baseValue = resolveTokenValue(tokens, refToken.$value || refToken, new Set(visited));
    const numericBase = parseFloat(baseValue);
    
    if (!isNaN(numericBase)) {
      const result = numericBase / divisor;
      // Return as integer if it's a whole number, otherwise with decimals
      return result % 1 === 0 ? result.toString() : result.toFixed(2);
    }
  }
  
  return value;
}

// Format composite objects into useful strings
function formatCompositeValue(value, type) {
  if (typeof value !== 'object' || value === null) {
    return value;
  }
  
  switch (type) {
    case 'border':
      // Format as CSS border shorthand: width style color
      const width = value.width || '0';
      const style = value.style || 'none';
      const color = value.color || 'transparent';
      return `${width} ${style} ${color}`;
    
    case 'typography':
      // Format as multi-property string
      const parts = [];
      if (value.fontSize) parts.push(`${value.fontSize}`);
      if (value.lineHeight) parts.push(`/${value.lineHeight}`);
      if (value.fontWeight) parts.push(value.fontWeight);
      if (value.fontFamily) parts.push(value.fontFamily);
      return parts.join(' ');
    
    case 'boxShadow':
      // Format as CSS box-shadow
      const x = value.x || '0';
      const y = value.y || '0';
      const blur = value.blur || '0';
      const spread = value.spread || '0';
      const shadowColor = value.color || '#000000';
      const inset = value.type === 'innerShadow' ? 'inset ' : '';
      return `${inset}${x}px ${y}px ${blur}px ${spread}px ${shadowColor}`;
    
    default:
      // For unknown composite types, return JSON string
      return JSON.stringify(value);
  }
}

// Format value based on token type
function formatValue(value, type) {
  // Handle composite values first
  if (typeof value === 'object' && value !== null) {
    return formatCompositeValue(value, type);
  }
  
  // If value is numeric and type suggests it's a dimension/spacing, add px
  if (type && (type === 'dimension' || type === 'spacing' || type === 'sizing')) {
    const numericValue = parseFloat(value);
    if (!isNaN(numericValue) && !value.toString().includes('px')) {
      return `${value}px`;
    }
  }
  
  return value;
}

// Create and export the token resolver
export function createTokenResolver() {
  const tokens = loadAllTokenFiles();
  
  return {
    // Resolve a token by its path
    resolve(tokenPath) {
      const token = getTokenByPath(tokens, tokenPath);
      if (!token) return null;
      
      const value = token.$value !== undefined ? token.$value : token;
      const resolved = resolveTokenValue(tokens, value);
      
      // Format the value based on type
      return formatValue(resolved, token.$type);
    },
    
    // Get detailed token information
    getTokenInfo(tokenPath) {
      const token = getTokenByPath(tokens, tokenPath);
      if (!token) return null;
      
      const value = token.$value !== undefined ? token.$value : token;
      const resolved = resolveTokenValue(tokens, value);
      const formatted = formatValue(resolved, token.$type);
      
      return {
        original: value,
        resolved: resolved,
        formatted: formatted,
        type: token.$type || null
      };
    },
    
    // Check if a token exists
    exists(tokenPath) {
      return getTokenByPath(tokens, tokenPath) !== null;
    }
  };
}