const express = require("express");
const axios = require("axios");
const app = express();

// Настройка шаблонизатора EJS
app.set("view engine", "ejs");
app.set("views", "./views");

// Главный маршрут
app.get("/:count/news/for/:category", async (req, res) => {
  const { count, category } = req.params;
  const rssUrl = `https://www.vedomosti.ru/rss/rubric/${category}`;
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}`;

  try {
    const response = await axios.get(apiUrl);
    const news = response.data.items.slice(0, parseInt(count));

    res.render("news", {
      category,
      count,
      news,
    });
  } catch (error) {
    res.send(`<h2>Ошибка загрузки новостей: ${error.message}</h2>`);
  }
});

// Запуск сервера
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
