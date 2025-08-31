const axios = require('axios');

const random = (callback) => {
  const url = "https://random-word-api.herokuapp.com/word";
  axios.get(url)
  .then(function ({data}) {
    // handle success
      callback(undefined, {
        word: data[0]
      });
  })
  .catch(function (error) {
    // handle error
    callback("Unable to connect to random word service.", undefined);
  });
}

module.exports = random;