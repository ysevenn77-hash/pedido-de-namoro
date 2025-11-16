const messages = [
    "tu tem certeza?",
    "total certeza nega??",
    "ma rapai vou falar com tia poló",
    "TIA POLÓ OLHA ISSO",
    "Não funcionou droga!",
    "OH TIA NÊ, SEU GILBÉ..",
    "Ta ca bobonica não om...",
    "DONA LIVRA OLHA ELA AQUI ...",
    "Tu num quer mermo??",
    "vou te sequestrar!",
    "❤️... brincando",
    "av amor, num sei mai nem oq falar om plmds",
    "era só ter falado antes",
    "aff",
    "quer nem um pouquinho??"
];

let messageIndex = 0;

function handleNahClick() {
    const NahButton = document.querySelector('.Nah-button');
    const SimButton = document.querySelector('.yes-button');
    NahButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(SimButton).fontSize);
    SimButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleSimClick() {
    window.location.href = "yes_page.html";
}