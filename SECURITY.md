# Security

Report vulnerabilities through [GitHub private vulnerability reporting](../../security/advisories/new)
when it is enabled. If it is unavailable, contact the maintainer privately through
the GitHub profile. Keep financial documents, client data and credentials out of
public issues and pull requests.

## Trust model

- Folio runs on your computer. The desktop service and the stdio MCP server
  (`folio-review-mcp`, `dist/mcp/folio-mcp.mjs`) read only the PDFs and text sent
  to them, and send nothing to a hosted service.
- The desktop service listens on `127.0.0.1` and rejects requests for other hosts
  or origins. Workspace tools are off until you allow them in **Agent MCP & Bridge**.
- Findings are proposals. Every figure needs a reviewer to check it against the
  source before it is relied on.
- What your AI client sends to its model provider is governed by the client and
  provider settings, not by Folio.
