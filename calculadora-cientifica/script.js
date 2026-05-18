const display = document.getElementById('display');

function appendToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

// Evalúa la expresión actual con eval()
function calculate() {
  try {
    const expression = display.value;
    if (!expression) return;
    const result = eval(expression);
    display.value = result;
  } catch (e) {
    display.value = 'Error';
    setTimeout(clearDisplay, 1500);
  }
}

// Calcula la raíz cuadrada del valor actual
function calcSqrt() {
  try {
    const value = parseFloat(eval(display.value));
    if (isNaN(value)) throw new Error();
    display.value = Math.sqrt(value);
  } catch (e) {
    display.value = 'Error';
    setTimeout(clearDisplay, 1500);
  }
}

// Solicita el exponente con prompt() y calcula x^n usando Math.pow()
function calcPow() {
  try {
    const base = parseFloat(eval(display.value));
    if (isNaN(base)) throw new Error('Base inválida');

    const expStr = prompt(`Ingrese el exponente (n) para calcular ${base}^n:`);
    if (expStr === null) return; // Usuario canceló

    const exp = parseFloat(expStr);
    if (isNaN(exp)) {
      alert('Exponente no válido.');
      return;
    }

    display.value = Math.pow(base, exp);
  } catch (e) {
    display.value = 'Error';
    setTimeout(clearDisplay, 1500);
  }
}

// Calcula el logaritmo natural (Math.log) del valor actual
function calcLog() {
  try {
    const value = parseFloat(eval(display.value));
    if (isNaN(value) || value <= 0) throw new Error();
    display.value = Math.log(value);
  } catch (e) {
    display.value = 'Error';
    setTimeout(clearDisplay, 1500);
  }
}
