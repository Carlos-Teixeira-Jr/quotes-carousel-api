const axios = require("axios");

async function translateText(text) {
  try {
    const response = await axios.get(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=en|pt-BR`
    );

    return response.data.responseData.translatedText;
  } catch (err) {
    console.error(
      "Erro na tradução:",
      err.response?.data || err.message
    );

    return text;
  }
}

module.exports = { translateText };