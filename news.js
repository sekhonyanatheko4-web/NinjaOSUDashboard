const Parser = require('rss-parser');
const parser = new Parser();

let cache = [];
const CACHE_DURATION = 60000; // 1 minute cache
let lastUpdate = 0;

async function fetchNews() {
  const now = Date.now();
  if (cache.length && (now - lastUpdate) < CACHE_DURATION) {
    return cache;
  }

  const feeds = [
    'https://feeds.bbci.co.uk/news/business/rss.xml',  // Global business
    'https://www.reuters.com/arc/outboundfeeds/newsroom_africa/?outputType=xml'  // Africa news
  ];

  cache = [];
  for (let url of feeds) {
    try {
      const feed = await parser.parseURL(url);
      cache.push(...feed.items.slice(0, 5).filter(i =>
        i.title.match(/Lesotho|beef|grain|mill|export|regulation/i) ||
        (i.content && i.content.match(/Lesotho|beef|grain|mill|export|regulation/i))
      ).map(i => ({
        type: '🟠',
        title: i.title || 'No title',
        link: i.link,
        pub: i.pubDate,
        source: new URL(url).hostname
      })));
    } catch(e) {
      console.log('RSS fetch error:', e.message);
    }
  }

  lastUpdate = now;
  return cache;
}

module.exports = { fetchNews };