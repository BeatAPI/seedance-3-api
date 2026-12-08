# Seedance 3 API Starter Kit — Python, Node.js & cURL (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/seedance-2.5-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

> **Watchlist Notice:** ByteDance has not published a public Seedance 3.0 API yet. This repository does not fabricate Seedance 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **Seedance 2.5** (`seedance-2.5`) and **Seedance 2.5 Flash** (`seedance-2.5-flash`) endpoints today, with a configurable `BEATAPI_MODEL` override ready for Day-0 switching when Seedance 3 launches.

Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter examples plus a local cost estimator for calling **Seedance 3** (`seedance-2.5`) through BeatAPI's unified gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Live Model Page & Playground:** [beatapi.io/seedance-2.5-api](https://beatapi.io/seedance-2.5-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p (seedance-2.5)` | **$0.0968** / second | $0.7745 per 8s clip (no video ref) |
| `720p (seedance-2.5)` | **$0.1954** / second | $1.5633 per 8s clip (no video ref) |
| `480p (seedance-2.5-flash)` | **$0.0597** / second | $0.4777 per 8s clip (fast tier) |
| `720p (seedance-2.5-flash)` | **$0.1284** / second | $1.0273 per 8s clip (fast tier) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/seedance-3-api.git
cd seedance-3-api
export BEATAPI_API_KEY=sk-your-beatapi-key

# Estimate cost locally (no API key required)
node scripts/estimate-cost.mjs 10

# Run with Node.js 20+ (zero dependencies)
node node/quickstart.mjs

# Or run with Python 3 (zero dependencies)
python3 python/client.py
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/seedance-2.5-api](https://beatapi.io/seedance-2.5-api)
- **Seedance 2.5 Flash API:** [beatapi.io/seedance-2.5-flash-api](https://beatapi.io/seedance-2.5-flash-api)
- **BeatAPI Model Directory:** [beatapi.io/models](https://beatapi.io/models)
- **BeatAPI/awesome-seedance-3-prompts:** [github.com/BeatAPI/awesome-seedance-3-prompts](https://github.com/BeatAPI/awesome-seedance-3-prompts)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/seedance-3-mcp](https://github.com/BeatAPI/seedance-3-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/seedance-3-comfyui](https://github.com/BeatAPI/seedance-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-seedance-3](https://github.com/BeatAPI/n8n-nodes-seedance-3)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
