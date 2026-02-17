const express = require("express");
const axios = require("axios");

const router = express.Router();

router.get("/:symbol", async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query`,
      {
        params: {
          function: "GLOBAL_QUOTE",
          symbol: symbol,
          apikey: process.env.STOCK_API_KEY
        }
      }
    );

    res.json(response.data["Global Quote"]);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});

module.exports = router;
