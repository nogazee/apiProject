const axios = require('axios');

const translate = (content, callback) => {
    const url = "https://api.funtranslations.com/translate/pirate.json?text=" + encodeURIComponent(content);
    axios.get(url)
    .then(function ({data}) {
        // handle success
        callback(undefined, {
            translation: data.contents.translated
        });
    })
    .catch(function (error) {
        // handle error
        if (error.status === 400) {
            callback("Text to translate is missing", undefined);
        } else {
            callback("Unable to connect to translation service.", undefined);
        }
    });
}

module.exports = translate;