const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
let currentInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.classList.contains('clear')) {
      currentInput = '';
      display.value = '';
    } else if (button.classList.contains('equal')) {
      try {
        display.value = eval(currentInput);
        currentInput = display.value;
      } catch {
        display.value = 'Error';
        currentInput = '';
      }
    } else {
      currentInput += button.getAttribute('data-value');
      display.value = currentInput;
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (!isNaN(key) || ['+', '-', '*', '/', '.'].includes(key)) {
    currentInput += key;
    display.value = currentInput;
  } else if (key === 'Enter') {
    try {
      display.value = eval(currentInput);
      currentInput = display.value;
    } catch {
      display.value = 'Error';
      currentInput = '';
    }
  } else if (key.toLowerCase() === 'c') {
    currentInput = '';
    display.value = '';
  } else if (key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
  }
});
