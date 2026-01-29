const messages = [
        "¿Estás segura?",
        "¿De verdad segura?",
        "¿Estás realmenteeee segura?",
        "Viborita, por favor...",
        "¡Piénsalo OÑO!",
        "Si dices que no, me pondré muy triste ñiñiñi...",
        "Me pondré muy triste ñiñiñiñi...",
        "Me pondré muy, muy triste ñeñeñeñe...",
        "Vale, dejo de preguntar zeta zeta zeta...",
        "Es broma, ¡di que sí, por favor! ñoooou ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}