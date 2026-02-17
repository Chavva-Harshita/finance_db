const express = require("express");
const axios = require("axios");
const calculateMarketMood = require("../services/sentiment");


const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines`,
      {
        params: {
          category: "business",
          country: "us",
          apiKey: process.env.NEWS_API_KEY
        }
      }
    );

const articles = response.data.articles;
const mood = calculateMarketMood(articles);

res.json({ articles, mood });

  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

module.exports = router;


