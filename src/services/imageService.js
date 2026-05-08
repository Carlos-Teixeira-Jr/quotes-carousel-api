const axios = require("axios");

async function getAuthorImage(author) {
  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      author
    )}`;

    const response = await axios.get(url, {
      headers: {
        "User-Agent": "quote-carousel-api/1.0 (contato: teixeirahist1988@gmail.com)",
        "Accept": "application/json"
      }
    });

    return response.data?.thumbnail?.source || null;
  } catch (err) {
    console.error(
      "Erro ao buscar imagem:",
      err.response?.data || err.message
    );

    return null;
  }
}

module.exports = { getAuthorImage };