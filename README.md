# 👑 NINJA OSU DYNASTY DASHBOARD

## Project Overview
Full-stack real-time intelligence dashboard for the Ninja OS Universe, featuring:
- **Akashic Data APIs** - Real-time streaming of Titan manifest & toolbox
- **React Frontend** - Multi-tab dashboard with live data binding
- **Dynasty Scanner** - File-based alert system for business operations
- **RSS Intelligence** - Lesotho/Meats industry news aggregation
- **Telegram C2** - Mobile command & control for push alerts
- **Docker Orchestration** - Multi-service production deployment

## Quick Start

### Development
```bash
npm install
npm start  # Starts server + webpack dev server
```
Visit `http://localhost:3000`

### Production
```bash
npm run build  # Minify assets
npm run prod   # Run with Telegram C2
```

### Telegram Bot
1. Create bot: [@BotFather](https://t.me/botfather)
2. Copy token → `.env` file
3. `npm run telegram` or included in `npm run prod`

**Commands:**
- `/dynasty` - TOP 5 active alerts
- `/health` - System status

## API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | GET | System health & uptime |
| `/api/manifest` | GET | Titan universe manifest |
| `/api/toolbox` | GET | 16-tool availability |
| `/api/alerts` | GET | System alerts (auth) |
| `/api/news` | GET | RSS Lesotho/Meats feed |
| `/api/dynasty-alerts` | GET | Business file alerts |
| `/api/docs` | GET | Available documents (auth) |
| `WS /ws` | WebSocket | Real-time events |

## Directory Structure

```
NinjaOSUDashboard/
├── server.js              # Express backend
├── telegram.js            # Telegram C2 bot
├── dynasty-scanner.js     # File alert scanner
├── news.js                # RSS aggregator
├── src/
│   ├── App.jsx           # React tabs (Overview/Businesses/Projects/Simulation/Logs)
│   ├── index.js          # React entry point
│   └── index.css         # Dark theme styling
├── public/               # Static assets
├── Dockerfile            # Production image
├── docker-compose.yml    # 3-service orchestration
├── package.json          # Dependencies
├── .env                  # Environment variables
└── .gitignore           # Git exclusions
```

## Phases Completed

✅ **Phase 1-4:** Foundation & Docker setup  
✅ **Phase 5:** Akashic API integration  
✅ **Phase 6-7:** Scanner & health endpoints  
✅ **Phase 8-9:** React UI with tabs  
✅ **Phase 10:** ESLint/Jest validation  
✅ **Phase 11:** Dynasty file scanner  
✅ **Phase 12:** RSS news aggregation  
✅ **Phase 13:** Docker multi-service  
✅ **Phase 14:** Telegram C2 command & control  
⏳ **Phase 15:** Production build & GitOps  
⏳ **Phase 16:** Docker scaling & monitoring  

## Environment Variables

```
TELEGRAM_TOKEN=your_bot_token
NODE_ENV=production
PORT=8000
API_KEY=your-secret-key
```

## Production Deployment

### Docker
```bash
docker-compose up -d --scale dynasty=3
docker ps                    # View containers
docker logs -f dynasty-dashboard  # Monitor logs
```

### Vercel/Heroku
```bash
npm run build
git push origin main         # Auto-deploy from GitHub
```

## Monitoring

- **Health:** `curl http://localhost:8000/api/health`
- **Alerts:** `curl http://localhost:8000/api/dynasty-alerts`
- **Docker:** `docker stats`
- **Telegram:** `/health` command

## Architecture

```
┌─────────────────────────────────────────────────────┐
│          Frontend (React 3000)                      │
│  Tabs: Overview|Businesses|Projects|Simulation|Logs│
└──────────────┬──────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│      Backend API Server (Express 8000)              │
│  ├─ Akashic APIs (/manifest, /toolbox)             │
│  ├─ Dynasty Scanner (/dynasty-alerts)              │
│  ├─ RSS Feeds (/news)                              │
│  └─ Health Checks (/health, /ws)                   │
└──────────────┬───────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────────────────┐
│      Data Layer                                     │
│  ├─ D:\Ninja OS Universe\05Akashic (Manifest/Toolbox)
│  ├─ Active Office (File Scanner)                   │
│  ├─ BBC/Reuters RSS Feeds                          │
│  └─ Telegram API (C2)                              │
└─────────────────────────────────────────────────────┘
```

## Performance

- **Uptime:** Docker health checks + auto-restart
- **Scaling:** Multi-container via docker-compose
- **Caching:** 60s TTL for RSS feeds
- **Real-time:** WebSocket for live events
- **Alert Response:** <100ms from scanner

## Security Notes

- API Key required for `/api/alerts` & `/api/docs`
- Environment variables for sensitive data
- Read-only Akashic mounts in Docker
- No hardcoded credentials

## Support

For issues:
1. Check health endpoint: `/api/health`
2. Review Docker logs: `docker logs <container>`
3. Verify `.env` configuration
4. Restart services: `docker-compose restart`

---

**Status:** Ninja OSU Dynasty Empire Operational 👑🚀
**Version:** 1.0
**Last Updated:** 2026-03-22