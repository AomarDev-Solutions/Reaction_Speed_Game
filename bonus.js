let startTime;
let score = 0;
// --- Returning function for scoring ---
function multiplier(factor) {
    return function(points) {
        return factor * points;
    };
}
const doublePoints = multiplier(2);

// --- Callback to check reaction ---
function checkReaction(reactionTime, callback) {
    let points = 0;
    if(reactionTime < 0.5) {
        points = doublePoints(10); //First Click bonus

    } else if(reactionTime < 1) {
        points = 5
    }
    callback(points); //callback with result
};

// --- Callback handler ---
function updateScore(points) {
    if(points > 0) {
        messageEl.textContent = `⚡ Great! You scored ${points} points!`;
        score += points;

    } else {
        messageEl.textContent = `⏱ Too slow! No points.`;
    }
    scoreEl.textContent = `Score: ${score}`;
}

// --- DOM elements ---
const startBtn = document.getElementById('startBtn');
const box = document.getElementById('box');
const messageEl = document.getElementById('message');
const scoreEl = document.getElementById('score');

// --- Start game ---
startBtn.addEventListener('click', () => {
    messageEl.textContent = `Wait for the box...`;
    box.style.display = 'none';

      // Show box after random delay
      setTimeout(() => {
        box.style.display = 'block';
        startTime = Date.now() //record start time

      }, Math.random() *2000 + 1000) // 1-3 sec delay
});

// --- Click box ---
box.addEventListener('click', () => {
    const reactionTime = (Date.now()  - startTime) / 1000; // in seconds
    box.style.display = 'none';
    checkReaction(reactionTime, updateScore) // callback
})

