require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const token = process.env.TELEGRAM_TOKEN || 'YOUR_BOT_TOKEN_HERE';
const bot = new TelegramBot(token, { polling: false });

// Listen for /dynasty command
bot.onText(/\/dynasty/, async (msg) => {
  const chatId = msg.chat.id;
  try {
    const response = await fetch('http://localhost:8000/api/dynasty-alerts');
    const alerts = await response.json();
    
    if (alerts && alerts.length > 0) {
      const alertText = alerts.slice(0, 5)
        .map((a, i) => `${i+1}. ${a.type} ${a.title}`)
        .join('\n');
      bot.sendMessage(chatId, `🔴 **NINJA OSU TOP ALERTS:**\n\n${alertText}`);
    } else {
      bot.sendMessage(chatId, '🟢 All clear - no active alerts');
    }
  } catch (error) {
    bot.sendMessage(chatId, `⚠️ Error fetching alerts: ${error.message}`);
  }
});

// Listen for /health command
bot.onText(/\/health/, async (msg) => {
  const chatId = msg.chat.id;
  try {
    const response = await fetch('http://localhost:8000/api/health');
    const health = await response.json();
    bot.sendMessage(chatId, `📡 **EMPIRE STATUS:**\n${JSON.stringify(health, null, 2)}`);
  } catch (error) {
    bot.sendMessage(chatId, `⚠️ Error: ${error.message}`);
  }
});

console.log('🤖 Telegram C2 Ready - /dynasty command active');