var display = document.getElementById("display");
var cislo = "0";
var prvni = null;
var znaminko = "";
var nove = true;
var unaryUsed = false;

function ukaz() {
    display.value = cislo;
}

function format(x) {
    if (!isFinite(x)) return "Error";
    return String(Number(Number(x).toPrecision(15)));
}

function number(x) {
    if (cislo == "Error") clearAll();
    if (nove) {
        cislo = x == "." ? "0." : x;
        nove = false;
    } else if (x == "." && cislo.indexOf(".") == -1) {
        cislo += x;
    } else if (x != "." && cislo == "0") {
        cislo = x;
    } else if (x != ".") {
        cislo += x;
    }
    unaryUsed = false;
    ukaz();
}

function operator(x) {
    if (prvni != null) {
        if (!nove || unaryUsed) {
            cislo = format(spocitej());
            ukaz();
        } else {
            znaminko = x;
            return;
        }
    }
    prvni = Number(cislo);
    znaminko = x;
    nove = true;
    unaryUsed = false;
}

function spocitej() {
    var druhe = Number(cislo);

    if (znaminko == "+") return prvni + druhe;
    if (znaminko == "-") return prvni - druhe;
    if (znaminko == "*") return prvni * druhe;
    if (znaminko == "/") {
        if (druhe == 0) return "Error";
        return prvni / druhe;
    }
}

function equals() {
    if (prvni != null) {
        cislo = format(spocitej());
        ukaz();
        prvni = null;
        znaminko = "";
        nove = true;
        unaryUsed = false;
    }
}

function clearAll() {
    cislo = "0";
    prvni = null;
    znaminko = "";
    nove = true;
    unaryUsed = false;
    ukaz();
}

function clearEntry() {
    cislo = "0";
    nove = true;
    unaryUsed = false;
    ukaz();
}

function changeSign() {
    if (cislo != "0") {
        cislo = cislo.charAt(0) == "-" ? cislo.substring(1) : "-" + cislo;
        ukaz();
    }
    unaryUsed = true;
}

function percent() {
    if (prvni != null && (znaminko == "+" || znaminko == "-")) {
        cislo = format(prvni * Number(cislo) / 100);
    } else {
        cislo = format(Number(cislo) / 100);
    }
    ukaz();
    nove = true;
    unaryUsed = true;
}

function backspace() {
    if (cislo.length > 1) {
        cislo = cislo.substring(0, cislo.length - 1);
    } else {
        cislo = "0";
    }
    ukaz();
    unaryUsed = false;
}

function reciprocal() {
    cislo = Number(cislo) == 0 ? "Error" : format(1 / Number(cislo));
    ukaz();
    nove = true;
    unaryUsed = true;
}

function square() {
    cislo = format(Number(cislo) * Number(cislo));
    ukaz();
    nove = true;
    unaryUsed = true;
}

function squareRoot() {
    cislo = Number(cislo) < 0 ? "Error" : format(Math.sqrt(Number(cislo)));
    ukaz();
    nove = true;
    unaryUsed = true;
}

document.onkeydown = function (event) {
    if (event.key >= "0" && event.key <= "9") number(event.key);
    if (event.key == ".") number(".");
    if (event.key == "+" || event.key == "-" ||
        event.key == "*" || event.key == "/") operator(event.key);
    if (event.key == "Enter" || event.key == "=") equals();
    if (event.key == "Escape") clearAll();
    if (event.key == "Backspace") backspace();
};

function randomDuration() {
    return (1 + Math.random() * 5).toFixed(2);
}

function randomDirection() {
    return Math.random() < 0.5 ? "normal" : "reverse";
}

function setRainbow(element) {
    var colors = "#ff1744, #ff9100, #ffea00, #00e676, #00e5ff, #2979ff, #d500f9, #ff1744";
    var flowTime = randomDuration();
    var colorTime = randomDuration();
    var flowDelay = -(Math.random() * flowTime).toFixed(2);
    var colorDelay = -(Math.random() * colorTime).toFixed(2);

    element.style.backgroundImage = "linear-gradient(90deg, " + colors + ")";
    element.style.backgroundSize = "400% 100%";
    element.style.animation =
        "rainbow-flow " + flowTime + "s linear " + flowDelay + "s infinite " + randomDirection() +
        ", rainbow-text " + colorTime + "s linear " + colorDelay + "s infinite " + randomDirection();

    if (element.className == "calculator") {
        element.style.animation += ", drunk-wobble 8s linear infinite";
    }
}

document.body.style.setProperty("--wave-duration", randomDuration() + "s");
document.body.style.setProperty("--wave-delay", -(Math.random() * 5).toFixed(2) + "s");
document.body.style.setProperty("--wave-direction", randomDirection() == "normal" ? "alternate" : "alternate-reverse");
document.body.style.animation =
    "rainbow-flow " + randomDuration() + "s linear " + -(Math.random() * 5).toFixed(2) +
    "s infinite " + randomDirection() +
    ", rainbow-text " + randomDuration() + "s linear " + -(Math.random() * 5).toFixed(2) +
    "s infinite " + randomDirection();

setRainbow(document.querySelector(".calculator"));
setRainbow(document.querySelector(".slot-area"));
setRainbow(document.getElementById("display"));

var slotMachines = document.querySelectorAll(".slot-machine");
for (var i = 0; i < slotMachines.length; i++) {
    setRainbow(slotMachines[i]);
}

var rainbowCells = document.querySelectorAll("td");
for (var i = 0; i < rainbowCells.length; i++) {
    setRainbow(rainbowCells[i]);
}

var rainbowButtons = document.querySelectorAll("button");
for (var i = 0; i < rainbowButtons.length; i++) {
    setRainbow(rainbowButtons[i]);
}

document.querySelector(".calculator").addEventListener("click", function (event) {
    if (event.target.closest("button")) {
        var usedColors = [];

        function randomColor() {
            var color;
            do {
                color = "#" + ("000000" + Math.floor(Math.random() * 16777216).toString(16)).slice(-6);
            } while (usedColors.indexOf(color) != -1);
            usedColors.push(color);
            return color;
        }

        document.body.style.backgroundColor = randomColor();
        document.body.style.color = randomColor();

        var calculator = document.querySelector(".calculator");
        calculator.style.backgroundColor = randomColor();
        calculator.style.borderColor = randomColor();
        calculator.style.color = randomColor();

        var display = document.getElementById("display");
        display.style.backgroundColor = randomColor();
        display.style.color = randomColor();

        var cells = document.querySelectorAll("td");
        for (var i = 0; i < cells.length; i++) {
            cells[i].style.backgroundColor = randomColor();
        }

        var buttons = document.querySelectorAll("button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].style.backgroundColor = randomColor();
            buttons[i].style.color = randomColor();
            buttons[i].style.border = "2px solid " + randomColor();
        }
    }
});

var slotSymbols = ["7", "🍒", "★", "BAR", "💎"];

function showMaxWin() {
    var overlay = document.getElementById("winOverlay");
    var colors = ["#ff1744", "#ff9100", "#ffea00", "#00e676", "#00e5ff", "#d500f9"];
    overlay.textContent = "";

    for (var i = 0; i < 30; i++) {
        var message = document.createElement("span");
        message.textContent = "MAX WIN";
        message.style.color = colors[i % colors.length];
        message.style.animationDelay = "-" + (Math.random() * 0.3).toFixed(2) + "s";
        overlay.appendChild(message);
    }

    overlay.classList.add("show");
}

function spinMachine(machine) {
    var button = machine.querySelector(".spin-button");
    var reels = machine.querySelectorAll(".reel");
    var overlay = document.getElementById("winOverlay");

    button.disabled = true;
    machine.classList.remove("win");
    overlay.classList.remove("show");

    for (let i = 0; i < reels.length; i++) {
        let reel = reels[i];
        let result = slotSymbols[Math.floor(Math.random() * slotSymbols.length)];

        reel.classList.add("spinning");
        setTimeout(function () {
            reel.textContent = result;
            reel.classList.remove("spinning");

            if (i == reels.length - 1) {
                button.disabled = false;
                if (reels[0].textContent == "7" &&
                    reels[1].textContent == "7" &&
                    reels[2].textContent == "7") {
                    machine.classList.add("win");
                    showMaxWin();
                }
            }
        }, 500 + i * 350);
    }
}

for (let i = 0; i < slotMachines.length; i++) {
    slotMachines[i].querySelector(".spin-button").addEventListener("click", function () {
        spinMachine(slotMachines[i]);
    });
}
