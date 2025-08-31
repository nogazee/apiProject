const axios = require('axios');

const dictionary = (word, callback) => {
  const url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + word;
  axios.get(url)
  .then(function ({data}) {
    // handle success
    callback(undefined, {
      definition: data[0].meanings[0].definitions[0].definition,
      synonyms: data[0].meanings[0].synonyms.join(", "),
      example: data[0].meanings[0].definitions[0].example
    });
  })
  .catch(function (error) {
    // handle error
    if (error.status === 404) {
      callback("Sorry, we couldn't find definitions for the word you were looking for.", undefined);
    } else {
      callback("Unable to connect to dictionary service.", undefined);
    }
  });
}

module.exports = dictionary;