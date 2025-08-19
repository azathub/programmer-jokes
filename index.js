import express from "express";
import axios from "axios";

const app = express();
const port = 3000;
const API_URL = "https://v2.jokeapi.dev/joke/programming";

app.use(express.static("public"));

app.get("/", async (req, res) => {
  try {
    const result = await axios.get(API_URL);
    res.render("index.ejs", {
      jokeType: result.data.type,
      joke: result.data.joke,
      setup: result.data.setup,
      delivery: result.data.delivery,
    });
  } catch (error) {
    res.render("index.ejs", { joke: "Error fetching joke." });
  }
});

app.listen(port, () => {
  `Your server running on port: ${port}`;
});
