 <script>
    const display = document.getElementById('display');
    let currentInput = '0';
    let previousInput = '';
    let operator = null;
    let shouldResetDisplay = false;

    function updateDisplay() {
      display.textContent = currentInput || '0';
    }

    function appendToDisplay(value) {
      if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
      }

      if (value === '.' && currentInput.includes('.')) return;

      if (currentInput === '0' && value !== '.') {
        currentInput = value;
      } else {
        currentInput += value;
      }

      updateDisplay();
    }

    function clearDisplay() {
      currentInput = '0';
      previousInput = '';
      operator = null;
      shouldResetDisplay = false;
      updateDisplay();
    }

    function deleteLast() {
      if (shouldResetDisplay) return;
      if (currentInput.length <= 1) {
        currentInput = '0';
      } else {
        currentInput = currentInput.slice(0, -1);
      }
      updateDisplay();
    }

    function calculate() {
      if (!operator || !previousInput) return;

      let result;
      const prev = parseFloat(previousInput);
      const curr = parseFloat(currentInput);

      if (isNaN(prev) || isNaN(curr)) return;

      switch (operator) {
        case '+':
          result = prev + curr;
          break;
        case '-':
          result = prev - curr;
          break;
        case '*':
          result = prev * curr;
          break;
        case '/':
          if (curr === 0) {
            result = 'Error';
          } else {
            result = prev / curr;
          }
          break;
        default:
          return;
      }

      currentInput = result.toString().length > 12 
        ? Number(result).toExponential(8) 
        : result.toString();

      operator = null;
      previousInput = '';
      shouldResetDisplay = true;
      updateDisplay();
    }

    function handleOperator(op) {
      if (currentInput === '') return;

      if (previousInput !== '') {
        calculate();
      }

      operator = op;
      previousInput = currentInput;
      shouldResetDisplay = true;
    }

    // Update operator buttons to use handleOperator
    document.querySelectorAll('.operator').forEach(btn => {
      const op = btn.textContent === '÷' ? '/' :
                 btn.textContent === '×' ? '*' :
                 btn.textContent === '−' ? '-' : '+';
      btn.onclick = () => handleOperator(op);
    });

    // ──────────────── Keyboard Support ────────────────
    document.addEventListener('keydown', (e) => {
      e.preventDefault();

      if (e.key >= '0' && e.key <= '9') {
        appendToDisplay(e.key);
      }
      else if (e.key === '.') {
        appendToDisplay('.');
      }
      else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        handleOperator(e.key);
      }
      else if (e.key === 'Enter' || e.key === '=') {
        calculate();
      }
      else if (e.key === 'Backspace' || e.key === 'Delete') {
        deleteLast();
      }
      else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clearDisplay();
      }
    });

    // Initial display
    updateDisplay();
  </script>
