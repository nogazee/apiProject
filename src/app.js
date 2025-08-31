const path = require("path");
const express = require("express");
const dictionary = require("./utils/dictionary");
const translate = require("./utils/translate");
const random = require("./utils/random");

const app = express();

// Define paths for Express config
const publicDirectoryPath = path.join(__dirname, "../public");

// Setup static directory to serve
app.use(express.static(publicDirectoryPath));

app.get("", (req, res) => {
  res.render("index", {});
});

app.get("/dictionary", (req, res) => {
  if (!req.query.text) {
    return res.send({
      error: "You must provide a word to search",
    });
  }
  dictionary(
    req.query.text,
    (error, { definition, synonyms, example = "Unavailable" } = {}) => {
      if (error) {
        return res.send({ error });
      }
      res.send({
        definition,
        synonyms,
        example,
      });
    }
  );
});

app.get("/translate", (req, res) => {
  if (!req.query.text) {
    return res.send({
      error:
        "You must provide a word to search before you can translate its definition.",
    });
  }
  translate(req.query.text, (error, { translation } = {}) => {
    if (error) {
      return res.send({ error });
    }
    res.send({
      translation
    });
  });
});

app.get("/random", (req, res) => {
  random((error, { word }) => {
    if (error) {
      return res.send({ error });
    }
    res.send({
      word,
    });
  });
});

app.listen(3000, () => {
  console.log("Server is up on port 3000");
});
