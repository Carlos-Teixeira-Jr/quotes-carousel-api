// src/server.js
const express = require("express");
const cors = require("cors");

const { getRandomQuote } = require("./services/quoteService");
const { translateText } = require("./services/translateService");
const { getAuthorImage } = require("./services/imageService");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/random-quote", async (req, res) => {
  try {
    const { quote, author } = await getRandomQuote();

    const translated = await translateText(quote);

    const image = await getAuthorImage(author);

    return res.json({
      quote: translated,
      author,
      image,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      error: "Erro ao buscar citação",
    });
  }
});

module.exports = app;