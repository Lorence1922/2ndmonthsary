const messages = [
    "You make every day brighter! ✨",
    "I love the way you smile. 😊",
    "Thank you for these amazing 2 months!",
    "You are my favorite person. ❤️",
    "I'm so excited for our future together!"
];

const btn = document.getElementById('surpriseBtn');
const text = document.getElementById('dynamic-text');
const envelope = document.getElementById('envelope');

let index = 0;

btn.addEventListener('click', () => {
    if (index < messages.length) {
        text.textContent = messages[index];
        text.style.color = "#c9184a";
        text.style.fontWeight = "bold";
        index++;
    } else {
        btn.style.display = "none";
        envelope.classList.remove('hidden');
    }
});

envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
});

// Floating hearts
const heartsBg = document.querySelector('.hearts-bg');

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (3 + Math.random() * 5) + 's';
    heart.style.opacity = Math.random();
    heartsBg.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createHeart, 400);
