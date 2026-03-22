const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const RSSParser = require('rss-parser');
const { startScanner } = require('./scanner');
const dynastyScanner = require('./dynasty-scanner');
const { fetchNews } = require('./news');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 8000;
const API_KEY = process.env.API_KEY || 'your-secret-api-key'; // Replace with a secure key

// --- WebSocket Setup ---
wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');
    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

function broadcast(data) {
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(data));
        }
    });
}

// --- Middleware ---
app.use(express.json());

// API Key Authentication Middleware
const apiKeyAuth = (req, res, next) => {
    const providedApiKey = req.headers['x-api-key'];
    if (!providedApiKey || providedApiKey !== API_KEY) {
        return res.status(401).json({ error: 'Unauthorized: Invalid API Key' });
    }
    next();
};

// --- API Endpoints ---

// Health Check
app.get('/api/health', (req, res) => res.json({
  status: 'operational',
  uptime: process.uptime(),
  akashic: fs.existsSync(path.resolve(__dirname, '../../Ninja OS Universe/05Akashic')),
  alerts: dynastyScanner.scanBusinessAlerts().length
}));

// GET Alerts
app.get('/api/alerts', apiKeyAuth, (req, res) => {
    fs.readFile(path.join(__dirname, 'alerts.json'), 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading alerts.json:', err);
            return res.status(500).json({ error: 'Failed to read alerts data' });
        }
        res.json(JSON.parse(data));
    });
});

// GET Docs
app.get('/api/docs', apiKeyAuth, (req, res) => {
    // Mocked based on grep search results
    const docs = [
        { name: 'KO_Meats_Material_Flow.json', path: '06_Metabolism/KO_Meats_Material_Flow.json', type: 'Data' },
        { name: 'Comprehensive Financial Projections.xlsx', path: '02_Beriah/Comprehensive Financial Projections.xlsx', type: 'Finance' },
        { name: 'Titan-Recon.ps1', path: '05Akashic/Titan-Recon.ps1', type: 'Script' },
        { name: 'Master_Property_Ledger.json', path: '06_Metabolism/Master_Property_Ledger.json', type: 'Data' }
    ];
    res.json(docs);
});

// GET News
app.get('/api/news', async (req, res) => {
    try {
        const news = await fetchNews();
        res.json(news.slice(0, 10));
    } catch (error) {
        console.error('Failed to fetch news:', error);
        res.status(500).json({ error: 'Failed to fetch news', details: error.message });
    }
});

// GET Dynasty Alerts
app.get('/api/dynasty-alerts', async (req, res) => {
  res.json(await dynastyScanner.scanBusinessAlerts());
});


// --- Serve React App in Production ---
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));

    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
}


// --- Start Server ---
server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
    startScanner(broadcast);
    // Placeholder for Telegram Webhook alert
    // if (some_critical_condition) {
    //     sendTelegramNotification('🔴 Critical Alert: ...');
    // }
});

// Export broadcast function for use in scanner.js
module.exports = { broadcast };
