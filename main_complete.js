let current = "0";


function render() {
    document.getElementById("display1").value = current;
    document.getElementById("display2").value = current;
}

// 숫자 입력
function N_append(number) {
    if (current == "0") {
        current = number;
    } else {
        current = current + number;
    }
    render();
}

// 연산자 입력
function S_operator(op) {
    let last = current[current.length - 1];

    if (last == '+' || last == '-' || last == '*' || last == '/') {
        current = current.slice(0, current.length - 1) + op;
    } else {
        current = current + op;
    }

    render();
}

// 삭제
function clearAll() {
    current = "0";
    render();
}

// dlete
function BackSpace() {
    if (current.length <= 1) {
        current = "0";
    } else {
        current = current.slice(0, current.length - 1);
    }
    render();
}

// 소수점
function addDot() {
    // 뒤에서부터 검사
    for (let i = current.length - 1; i >= 0; i--) {
        if (current[i] === '.') return;
        if (current[i] === '+' || current[i] === '-' || current[i] === '*' || current[i] === '/') break;
    }

    current = current + ".";
    render();
}

// +- 바꾸기
function ChangeSign() {
    let i = current.length - 1;

    // 마지막 숫자 찾기
    while (i >= 0 && ((current[i] >= '0' && current[i] <= '9') || current[i] === '.')) {
        i--;
    }

    let start = i + 1;
    let lastNum = current.slice(start);

    if (lastNum === "") return;

    // 앞에 -가 이미 있으면 제거
    if (i >= 0 && current[i] === '-') {
        current = current.slice(0, i) + lastNum;
    }
    // 앞에 +면 -로 변경
    else if (i >= 0 && current[i] === '+') {
        current = current.slice(0, i) + '-' + lastNum;
    }
    // 맨 앞 숫자인 경우
    else if (i < 0) {
        if (current[0] === '-') current = current.slice(1);
        else current = '-' + current;
    }
    // 그 외 (*, / 등 뒤)
    else {
        current = current.slice(0, i + 1) + '-' + lastNum;
    }

    render();
}

// 루트
function sqrt() {
    let num = parseFloat(current);
    if (num < 0) current = "Error";
    else current = Math.sqrt(num).toString();
    render();
}

// 퍼센트
function Percent() {
    let num = parseFloat(current);
    current = (num / 100).toString();
    render();
}

//파이
function Pi() {
    current = Math.PI.toString();
    render();
}

//상수 e
function E() {
    current = Math.E.toString();
    render();
}

//x^2
function POW_2() {
    let num = parseFloat(current);
    current = (num * num).toString();
    render();
}

//1/x
function inverse() {
    let num = parseFloat(current);
    if (num == 0) current = "Error";
    else current = (1 / num).toString();
    render();
}

//|x|
function abs() {
    let num = parseFloat(current);
    current = Math.abs(num).toString();
    render();
}

//원방
function sinFun() {
    let num = parseFloat(current);
    current = Math.sin(num).toString();
    render();
}
function cosFun() {
    let num = parseFloat(current);
    current = Math.cos(num).toString();
    render();
}
function tanFun() {
    let num = parseFloat(current);
    current = Math.tan(num).toString();
    render();
}

//log
function Log() {
    let num = parseFloat(current);
    if (num <= 0) current = "Error";
    else current = Math.log10(num).toString();
    render();
}

//ln
function Ln() {
    let num = parseFloat(current);
    if (num <= 0) current = "Error";
    else current = Math.log(num).toString();
    render();
}

//e^x
function EPOW() {
    let num = parseFloat(current);
    current = Math.exp(num).toString();
    render();
}

//R2 / R0
function Round2() {
    let num = parseFloat(current);
    current = num.toFixed(2).toString();
    render();
}
function Round0() {
    let num = parseFloat(current);
    current = Math.round(num).toString();
    render();
}

// 계산
function calculate() {
    try {
        let expr = current.replace(/\^/g, "**");
        let result = eval(expr);
        current = parseFloat(result.toFixed(10)).toString();
    } catch {
        current = "Error";
    }
    render();
}

document.addEventListener("DOMContentLoaded", function () {

    function connect(selector, func) {
        document.querySelectorAll(selector).forEach(function (btn) {
            btn.addEventListener("click", func);
        });
    }

    // 기본 기능
    connect(".abs", abs);
    connect(".pi", Pi);
    connect(".e", E);
    connect(".backspace", BackSpace);
    connect(".log", Log);

    // 추가 기능
    connect(".ln", Ln);
    connect(".inverse", inverse);
    connect(".epow", EPOW);
    connect(".pow2", POW_2);

    // x^y (연산자라서 따로 처리)
    connect(".pow", function () {
        S_operator("^");
    });

});