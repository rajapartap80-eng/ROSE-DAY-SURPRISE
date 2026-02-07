const mainRose = document.getElementById('mainRose');
const scene1 = document.getElementById('scene1');
const scene2 = document.getElementById('scene2');
const scene3 = document.getElementById('scene3');
const noBtn = document.getElementById('noBtn');

let noClickCount = 0;
const noMessages = [
    "Ek baar aur soch lo",
    "Are u sure..?",
    "Dekh lo",
    "Pkka?",
    "Soch lo"
];

// Scene 1: Click the rose
mainRose.addEventListener('click', () => {
    mainRose.classList.add('blast-animation');
    setTimeout(() => {
        scene1.classList.add('hidden');
        scene2.classList.remove('hidden');
    }, 1000);
});

// Scene 2: Handling Yes/No
function acceptRose() {
    scene2.classList.add('hidden');
    scene3.classList.remove('hidden');
    // Add blast animation here again if desired
}

function rejectRose() {
    if (noClickCount < noMessages.length) {
        noBtn.innerText = noMessages[noClickCount];
        noClickCount++;
    } else {
        noBtn.innerText = "Soch lo vapis!";
        noClickCount = 0; // Reset or keep changing
    }
}