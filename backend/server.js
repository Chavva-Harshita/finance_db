require("dotenv").config();
const express = require("express");
const cors = require("cors");

const newsRoutes = require("./routes/news");
const stockRoutes = require("./routes/stocks");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/news", newsRoutes);
app.use("/api/stocks", stockRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
