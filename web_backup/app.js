let currentBook = null;
let currentText = "";

function openBook(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!window.ePub) {
        alert("No se pudo cargar el lector EPUB. Comprueba Internet.");
        return;
    }

    const url = URL.createObjectURL(file);

    currentBook = ePub(url);

    document.getElementById("bookTitle").textContent = file.name;

    currentBook.renderTo("viewer", {
        width: "100%",
        height: "500px"
    });

    currentBook.ready.then(() => {
        currentBook.getMetadata().then(metadata => {
            document.getElementById("bookTitle").textContent =
                metadata.title || file.name;
        });
    });

    currentBook.loaded.navigation.then(nav => {
        currentBook.navigation = nav;
    });

    currentBook.on("rendered", () => {
        currentBook.getContents().then(contents => {
            currentText = contents.map(item =>
                item.document.body.innerText
            ).join("\n");
        });
    });
}

function readBook() {
    if (!currentText) {
        alert("Primero abre un libro EPUB.");
        return;
    }

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(currentText);
    speech.lang = "es-ES";
    speech.rate = 1;

    speechSynthesis.speak(speech);
}

function stopReading() {
    speechSynthesis.cancel();
}

function summarize() {
    alert("El asistente de inteligencia artificial se conectará en una siguiente fase.");
}
