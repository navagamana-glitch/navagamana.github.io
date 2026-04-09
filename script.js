



// Messages
const messages = [
"The greatest fear man can have is the fear of losing GOD's Love.",
"Love all beings; that is enough.",
"Discipline is the mark of intelligent living.",
"Real happiness lies within you.",
"GOD is ONE without a second.",
"Be simple and sincere.",
"Truth has no fear; untruth shivers at every shadow.",
"Patience is all the strength man needs.",
"Education should build character.",
"Faith is like life breath; impossible to live without it."
];

// Random message
function getRandomMessage() {
    return messages[Math.floor(Math.random() * messages.length)];
}

// Button click
document.getElementById("generateMessageBtn").addEventListener("click", () => {
    document.getElementById("messageDisplay").innerText = getRandomMessage();
});