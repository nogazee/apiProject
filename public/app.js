const dictionaryForm = document.querySelector("form");
const search = document.querySelector("input");
const definition = document.querySelector("#definition");
const synonyms = document.querySelector("#synonyms");
const example = document.querySelector("#example");
const translated = document.querySelector("#translated");
const error = document.querySelector("#error");

dictionaryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const word = search.value;
    fetch("http://localhost:3000/dictionary?text=" + word).then((response) => {
        response.json().then((data) => {
            if (data.error) {
                console.log(data.error);
                error.textContent = "Error: " + data.error;
            } else {
                translated.textContent = "Translated Definition: ";
                error.textContent = "";
                definition.textContent = "Definition: " + data.definition;
                synonyms.textContent = "Synonyms: " + data.synonyms;
                example.textContent = "Example: " + data.example;
            }
        });
    });
});

document.getElementById('translate-btn').addEventListener('click', () => {
    const content = definition.innerText.substring(12);
    fetch("http://localhost:3000/translate?text=" + content).then((response) => {
        response.json().then((data) => {
            if (data.error) {
                console.log(data.error);
                error.textContent = "Error: " + data.error;
            } else {
                error.textContent = "";
                translated.textContent = "Translated Definition: " + data.translation;
            }
        });
    });
})

document.getElementById("random-btn").addEventListener("click", () => {
    fetch("http://localhost:3000/random").then((response) => {
        response.json().then((data) => {
            if (data.error) {
                console.log(data.error);
                error.textContent = "Error: " + data.error;
            } else {
                error.textContent = "";
                search.value = data.word;
            }
        });
    });
})
