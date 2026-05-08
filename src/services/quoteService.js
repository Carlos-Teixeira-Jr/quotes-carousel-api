// src/services/quoteService.js
const axios = require("axios");

async function getRandomQuote() {
  const response = await axios.get("https://zenquotes.io/api/random");

  const data = response.data[0];

  return {
    quote: data.q,
    author: data.a,
  };
}

module.exports = { getRandomQuote };