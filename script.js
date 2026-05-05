function invocarSteve() {
    const sonido = document.getElementById("sonidoSteve");
    const musica = document.getElementById("musicaFondo");
    const modal = document.getElementById("modalSteve");
    const steve = document.getElementById("steveWalk");

    // 🔊 sonido
    if (sonido) {
        sonido.currentTime = 0;
        sonido.play().catch(e => console.log(e));
    }

    // 🎵 música
    if (musica) {
        musica.volume = 0.5;
        musica.play().catch(e => console.log(e));
    }

    // 🪟 modal
    if (modal) {
        modal.style.display = "block";
    }

    // 🟩 animación de Steve
    if (steve) {
        steve.classList.remove("steve-animar");

        // reiniciar animación
        void steve.offsetWidth;

        steve.classList.add("steve-animar");

        // ocultarlo al terminar
        setTimeout(() => {
            steve.classList.remove("steve-animar");
            steve.style.display = "none";
        }, 6000);
    }
}

function cerrarModal() {
    const modal = document.getElementById("modalSteve");
    if (modal) {
        modal.style.display = "none";
    }
}

// cerrar al hacer click fuera
window.onclick = function(event) {
    const modal = document.getElementById("modalSteve");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}