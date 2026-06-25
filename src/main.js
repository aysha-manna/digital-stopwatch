const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");

const displays = [
    {
        a: document.getElementById("a0"),
        b: document.getElementById("b0"),
        c: document.getElementById("c0"),
        d: document.getElementById("d0"),
        e: document.getElementById("e0"),
        f: document.getElementById("f0"),
        g: document.getElementById("g0")
    },
    {
        a: document.getElementById("a1"),
        b: document.getElementById("b1"),
        c: document.getElementById("c1"),
        d: document.getElementById("d1"),
        e: document.getElementById("e1"),
        f: document.getElementById("f1"),
        g: document.getElementById("g1")
    },
    {
        a: document.getElementById("a2"),
        b: document.getElementById("b2"),
        c: document.getElementById("c2"),
        d: document.getElementById("d2"),
        e: document.getElementById("e2"),
        f: document.getElementById("f2"),
        g: document.getElementById("g2")
    },
    {
        a: document.getElementById("a3"),
        b: document.getElementById("b3"),
        c: document.getElementById("c3"),
        d: document.getElementById("d3"),
        e: document.getElementById("e3"),
        f: document.getElementById("f3"),
        g: document.getElementById("g3")
    }
];

const digits = {
    0: ["a", "b", "c", "d", "e", "f"],
    1: ["b", "c"],
    2: ["a", "b", "g", "e", "d"],
    3: ["a", "b", "c", "d", "g"],
    4: ["f", "g", "b", "c"],
    5: ["a", "f", "g", "c", "d"],
    6: ["a", "f", "g", "e", "c", "d"],
    7: ["a", "b", "c"],
    8: ["a", "b", "c", "d", "e", "f", "g"],
    9: ["a", "b", "c", "d", "f", "g"]
};

function showNumber(num, position) {
    const segments = displays[position];

    for (let segment in segments) {
        segments[segment].style.opacity = "0";
    }

    digits[num].forEach(segment => {
        segments[segment].style.opacity = "1";
    });
}

function updateDisplay(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const minTens = Math.floor(minutes / 10);
    const minOnes = minutes % 10;
    const secTens = Math.floor(seconds / 10);
    const secOnes = seconds % 10;
    showNumber(minTens, 0);
    showNumber(minOnes, 1);
    showNumber(secTens, 2);
    showNumber(secOnes, 3);
}

let timer = null;
let totalSeconds = 0;

updateDisplay(totalSeconds);
startBtn.addEventListener("click", () => {
    if (timer !== null) return;
    timer = setInterval(() => {
        totalSeconds++;
        updateDisplay(totalSeconds);
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});