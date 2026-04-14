const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
const path = require("path");
const cors = require("cors");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const recentSearches = [];

app.get("/api/weather", async (req, res) => {
  try {
    const city = req.query.city;

    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
    const response = await axios.get(url);
    const data = response.data;

    const weatherData = {
      city: data.name,
      temperature: data.main.temp,
      condition: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon
    };

    recentSearches.unshift(weatherData);
    if (recentSearches.length > 5) {
      recentSearches.pop();
    }

    res.json(weatherData);
  } catch (error) {
    res.status(500).json({ error: "City not found or API error" });
  }
});

app.get("/api/history", (req, res) => {
  res.json(recentSearches);
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});