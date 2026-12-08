# Couple Court: AI Judge (MCP server)

Free remote MCP server (Streamable HTTP, stateless, no auth) for [Couple Court: AI Judge](https://apps.apple.com/us/app/couple-court-ai-judge/id6826103781), a comedy iPhone app where an AI judge settles petty arguments. **Entertainment only. Not legal or relationship advice.**

- Server URL: `https://mcp.getcouplescourt.com/mcp`
- Tools: `judge_argument` (fault percentages, funny sentence, peace deal, shareable verdict link), `get_app_info` (read-only)
- Privacy: https://mcp.getcouplescourt.com/privacy · Terms: https://mcp.getcouplescourt.com/terms · Support: mike@rawbales.com

The server is a thin wrapper: `judge_argument` calls the production Couple Court verdict API at getcouplescourt.com (same judge, same shareable `/v/<id>` pages), adds input caps, a per-IP rate limit (10/min, 100/day), serious-topic refusal, and an output word guard.

## Develop
```
npm install
npm run dev     # http://localhost:3000/mcp
npx @modelcontextprotocol/inspector --cli http://localhost:3000/mcp --transport http --method tools/list
```
Deployed on Vercel as project `couple-court-mcp` (Next.js). No environment variables required.
