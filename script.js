// FUNCION PARA MOSTRAR LA ANIMACION
function verAnimacion() {
    const barco = document.getElementById("barco");

    if (barco) {
        barco.classList.toggle("mover");
    }
}

// FUNCION PARA REPRODUCIR SONIDO
function reproducirSonido() {
    const audio = new AudioContext();

    const sonido = audio.createOscillator();
    const volumen = audio.createGain();

    sonido.connect(volumen);
    volumen.connect(audio.destination);

    sonido.frequency.value = 600;
    volumen.gain.value = 0.15;

    sonido.start();
    sonido.stop(audio.currentTime + 0.5);
}

// AUDIO HABLADO SOBRE EL CANAL DE PANAMA

function hablarCanal() {

    const mensaje = new SpeechSynthesisUtterance(
        "Bienvenidos a nuestra página educativa sobre el Canal de Panamá. " +
        "El Canal de Panamá es una vía de navegación que conecta los océanos Atlántico y Pacífico. " +
        "Fue inaugurado el 15 de agosto de 1914. " +
        "Sus esclusas permiten que los barcos suban y bajen mediante el control del nivel del agua. " +
        "El Canal es muy importante para Panamá porque facilita el comercio marítimo internacional " +
        "y contribuye al desarrollo económico de nuestro país. " +
        "Gracias por visitar nuestra página."
    );

    mensaje.lang = "es-ES";
    mensaje.rate = 0.9;
    mensaje.pitch = 1;

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(mensaje);
}