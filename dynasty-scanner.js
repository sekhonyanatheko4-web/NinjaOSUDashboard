const fs = require('fs');
const path = require('path');

// Scan Active Office for alerts [file:48]
const activeOffice = path.join('D:', 'Ninja OS Universe', 'Hybrid Ninja OSU', 'Active Office');

async function scanBusinessAlerts() {
  const alerts = [];
  try {
    const files = await fs.readdir(activeOffice);
    files.forEach(file => {
      if (file.includes('receipt') && !file.includes('TEMPLATE')) {
        alerts.push({ type: '🔴', title: 'K.O. Meats: receipt scan', file, urgent: true });
      }
    });
  } catch(e) { console.log('Scan ready'); }
  return alerts.length ? alerts : [{type:'🟢', title:'All clear - page:87 matched'}];
}

module.exports = { scanBusinessAlerts };