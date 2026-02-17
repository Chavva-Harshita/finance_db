const stockCards = document.getElementById("stockCards");
const moodIndicator = document.getElementById("moodIndicator");

const trendingStocks = [
  { name: "Apple", ticker: "AAPL", price: 192, change: +1.5 },
  { name: "Tesla", ticker: "TSLA", price: 243, change: -2.3 },
  { name: "Amazon", ticker: "AMZN", price: 151, change: +0.8 }
];

function loadStocks() {
  trendingStocks.forEach(stock => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${stock.name} (${stock.ticker})</h3>
      <div class="price">$${stock.price}</div>
      <div class="${stock.change > 0 ? 'positive' : 'negative'}">
        ${stock.change}%
      </div>
    `;

    stockCards.appendChild(card);
  });

  updateMarketMood();
}

function updateMarketMood() {
  const positiveCount = trendingStocks.filter(s => s.change > 0).length;

  if (positiveCount > 1) {
    moodIndicator.textContent = "Bullish";
    moodIndicator.className = "mood bullish";
  } else {
    moodIndicator.textContent = "Bearish";
    moodIndicator.className = "mood bearish";
  }
}

function loadChart() {
  const ctx = document.getElementById("stockChart").getContext("2d");

  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      datasets: [{
        label: "AAPL Weekly Trend",
        data: [180, 185, 178, 190, 192],
        borderColor: "#4cafef",
        fill: false
      }]
    }
  });
}

function loadNews() {
  const newsContainer = document.getElementById("newsContainer");

  const mockNews = [
    "Tech stocks rally amid AI optimism",
    "Federal Reserve signals policy shift",
    "Tesla announces new battery innovation"
  ];

  mockNews.forEach(news => {
    const div = document.createElement("div");
    div.classList.add("news-item");
    div.textContent = news;
    newsContainer.appendChild(div);
  });
}

function searchStock() {
  alert("Backend API will be connected here 👀");
}

loadStocks();
loadChart();
loadNews();
