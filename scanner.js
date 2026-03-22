const fs = require('fs');
const path = require('path');

function startScanner(broadcast) {
    console.log('Starting file system scanner...');

    const watchPath = process.env.NODE_ENV === 'production' 
        ? '/app/akashic_records' 
        : path.resolve(__dirname, '../../Ninja OS Universe/05Akashic'); // Watch the Akashic records
    const alertsFilePath = path.resolve(__dirname, 'alerts.json');

    fs.watch(watchPath, { recursive: true }, (eventType, filename) => {
        if (filename) {
            console.log(`File system event: ${eventType} on ${filename}`);

            // In a real scenario, you would have logic to parse the changed file
            // and determine if it constitutes a new alert.
            // For this demo, we'll create a generic alert when any change is detected.

            const newAlert = {
                id: new Date().getTime(),
                priority: '🔵',
                message: `File system activity detected: ${filename}`,
                timestamp: new Date().toISOString(),
                source: 'scanner.js'
            };

            // Broadcast the new alert via WebSocket
            broadcast({
                type: 'NEW_ALERT',
                payload: newAlert
            });

            // Optional: Append to alerts.json for persistence
            fs.readFile(alertsFilePath, (err, data) => {
                if (err) return;
                const alerts = JSON.parse(data);
                alerts.unshift(newAlert);
                fs.writeFile(alertsFilePath, JSON.stringify(alerts, null, 2), () => {});
            });
        }
    });
}

module.exports = { startScanner };
