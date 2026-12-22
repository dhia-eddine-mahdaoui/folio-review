# Folio's analysis MCP server (analyze_pdf, analyze_text) over stdio.
# Run:   docker run -i --rm ghcr.io/dhia-eddine-mahdaoui/folio-review-mcp
# Build: docker build -t folio-review-mcp .
FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY server ./server
COPY src ./src
COPY scripts/build-mcp.mjs ./scripts/build-mcp.mjs
RUN node scripts/build-mcp.mjs

FROM node:24-slim
WORKDIR /app
COPY --from=build /app/dist/mcp/folio-mcp.mjs ./folio-mcp.mjs
LABEL org.opencontainers.image.source="https://github.com/dhia-eddine-mahdaoui/folio-review" \
      org.opencontainers.image.description="Folio analysis MCP server: check figures in financial PDFs and text" \
      org.opencontainers.image.licenses="MIT" \
      io.modelcontextprotocol.server.name="io.github.dhia-eddine-mahdaoui/folio-review"
USER node
ENTRYPOINT ["node", "/app/folio-mcp.mjs"]
