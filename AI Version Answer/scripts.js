const add = (a, b) => a + b;
const substract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (b === 0 ? "Error!!!": a / b);

let firstNum = '';
let currentOp = null;
let resetDisplay = false;

const displayElement = document.getElementById('display');

function operate (op, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (op) {
        case '+': return add(a, b);
        case '-': return substract(a, b);
        case '*': return multiply(a, b);
        case '/': return divide(a, b);
        default: return b;
    }
}

function formatResult(num){
    if(typeof num !== 'number') return num;
    return Math.round(num * 10000) / 10000;
}

function handleNumber(num) {
    if (displayElement.textContent === '0' || resetDisplay){
        displayElement.textContent = num;
        resetDisplay = false;
    } else {
    if(num === '.' && displayElement.textContent.includes('.')) return;
    displayElement.textContent += num;
    }
}

function handleOperator(nextOp) {
    const value = displayElement.textContent;

    if (firstNum !== '' && currentOp !== null && !resetDisplay) {
        const result = operate(currentOp, firstNum, value);
        displayElement.textContent = formatResult(result);
        firstNum = result;
    } else {
        firstNum = value;
    }

    currentOp = nextOp;
    resetDisplay = true;
}

function calculate() {
    if (currentOp === null || resetDisplay) return;

    const result = operate(currentOp, firstNum, displayElement.textContent);
    displayElement.textContent = formatResult(result);

    firstNum = '';
    currentOp = null;
    resetDisplay = true;
}

document.querySelectorAll('[data-number]').forEach(button => {
    button.addEventListener('click', () => handleNumber(button.dataset.number));
});

document.querySelectorAll('[data-operator]').forEach(button => {
    button.addEventListener('click', () => handleOperator(button.dataset.operator));
});

document.getElementById('equals').addEventListener('click', calculate);

document.getElementById('clear').addEventListener('click', () => {
    firstNum = '';
    currentOp = null;
    displayElement.textContent = '0';
    resetDisplay = false;
});

document.getElementById('backspace').addEventListener('click', () => {
    if (displayElement.textContent.length > 1) {
        displayElement.textContent = displayElement.textContent.slice(0, -1);
    } else {
        displayElement.textContent = '0';
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === '/') {
        e.preventDefault();
    }

    if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
        handleNumber(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Backspace') {
        if (displayElement.textContent.length > 1) {
            displayElement.textContent = displayElement.textContent.slice(0, -1);
        } else {
            displayElement.textContent = '0';
        }
    } else if (['+', '-', '*', '/'].includes(e.key)) {
        handleOperator(e.key);
    } else if (e.key === 'Escape') {
        firstNum = '';
        currentOp = null;
        displayElement.textContent = '0';
        resetDisplay = false;
    }
});