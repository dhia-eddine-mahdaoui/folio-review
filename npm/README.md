# folio-review-mcp

An [MCP](https://modelcontextprotocol.io) server that reads financial documents. It extracts proposed figures and receipt fields from PDFs or page text and returns each one with its amount, unit, period and the source page and line. It also runs arithmetic and receipt checks and flags anything ambiguous. Everything runs on your computer; nothing is uploaded.

## Tools

| Tool | What it does |
| --- | --- |
| `analyze_pdf` | Reads a base64 PDF (up to 150 pages). Pages without a text layer come back in `needs_ocr`. |
| `analyze_text` | Reads page-ordered text. |

Both accept optional `metric`, `page`, `offset` and `limit` filters, and only process the data in the request.

## Use it

Needs Node 22 or newer.

```bash
claude mcp add folio-analysis -- npx -y folio-review-mcp
```

For other clients, run `npx -y folio-review-mcp` as a stdio server. Claude Desktop users can also install the `.mcpb` bundle from the [releases](https://github.com/dhia-eddine-mahdaoui/folio-review/releases).

This package is the analysis part of [Folio Review](https://github.com/dhia-eddine-mahdaoui/folio-review), a desktop workbench that adds OCR, reviewer approval and workpaper tools.

## License

MIT
