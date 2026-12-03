var display = document.getElementById("display");
var cislo = "0";
var prvni = null;
var znaminko = "";
var nove = true;

function ukaz() {
    display.value = cislo;
}

function number(x) {
    if (cislo == "Error") clearAll();
    if (nove) {
        cislo = x == "." ? "0." : x;
        nove = false;
    } else if (x != "." || cislo.indexOf(".") == -1) {
        cislo += x;
    }
    ukaz();
}

function operator(x) {
    if (prvni != null && !nove) {
        cislo = String(spocitej());
        ukaz();
    } else if (prvni != null && nove) {
        znaminko = x;
        return;
    }
    prvni = Number(cislo);
    znaminko = x;
    nove = true;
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
        cislo = String(spocitej());
        ukaz();
        prvni = null;
        znaminko = "";
        nove = true;
    }
}

function clearAll() {
    cislo = "0";
    prvni = null;
    znaminko = "";
    nove = true;
    ukaz();
}

function clearEntry() {
    cislo = "0";
    nove = true;
    ukaz();
}

function changeSign() {
    if (cislo != "0") {
        cislo = cislo.charAt(0) == "-" ? cislo.substring(1) : "-" + cislo;
        ukaz();
    }
}

function percent() {
    if (prvni != null && (znaminko == "+" || znaminko == "-")) {
        cislo = String(prvni * Number(cislo) / 100);
    } else {
        cislo = String(Number(cislo) / 100);
    }
    ukaz();
}

function backspace() {
    if (cislo.length > 1) {
        cislo = cislo.substring(0, cislo.length - 1);
    } else {
        cislo = "0";
    }
    ukaz();
}

function reciprocal() {
    cislo = Number(cislo) == 0 ? "Error" : String(1 / Number(cislo));
    ukaz();
    nove = true;
}

function square() {
    cislo = String(Number(cislo) * Number(cislo));
    ukaz();
    nove = true;
}

function squareRoot() {
    cislo = Number(cislo) < 0 ? "Error" : String(Math.sqrt(Number(cislo)));
    ukaz();
    nove = true;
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
