function calculateMarketMood(articles) {
  let positive = 0;
  let negative = 0;

  articles.forEach(article => {
    const text = article.title.toLowerCase();

    if (text.includes("rise") || text.includes("surge") || text.includes("gain")) {
      positive++;
    }

    if (text.includes("fall") || text.includes("drop") || text.includes("crash")) {
      negative++;
    }
  });

  if (positive > negative) return "Bullish";
  if (negative > positive) return "Bearish";
  return "Neutral";
}

module.exports = calculateMarketMood;
