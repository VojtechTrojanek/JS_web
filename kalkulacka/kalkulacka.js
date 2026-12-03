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
