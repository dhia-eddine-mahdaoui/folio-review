// Bundles the stdio MCP server (server/stdio.js) into one Node file with no
// runtime dependencies: dist/mcp/folio-mcp.mjs. Used by the Claude Desktop
// bundle (.mcpb) and by container builds.
import {build} from 'esbuild'
await build({entryPoints:['server/stdio.js'],bundle:true,minify:true,format:'esm',platform:'node',target:'node20',outfile:'dist/mcp/folio-mcp.mjs',
  banner:{js:"#!/usr/bin/env node\nimport {createRequire as __folioRequire} from 'node:module';const require=__folioRequire(import.meta.url);"}})
console.log('Built dist/mcp/folio-mcp.mjs')
