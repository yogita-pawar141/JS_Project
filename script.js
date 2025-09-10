 let display = document.getElementById('display');
        let currentInput = '0';
        let shouldResetDisplay = false;

        function updateDisplay() {
            display.textContent = currentInput;
            
            // Add animation effect
            display.style.transform = 'scale(1.02)';
            setTimeout(() => {
                display.style.transform = 'scale(1)';
            }, 100);
        }

        function clearDisplay() {
            currentInput = '0';
            shouldResetDisplay = false;
            updateDisplay();
        }

        function deleteLast() {
            if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }

        function appendToDisplay(value) {
            // Reset display if needed (after calculation)
            if (shouldResetDisplay && !isOperator(value)) {
                currentInput = '0';
                shouldResetDisplay = false;
            }
            
            // Handle initial zero
            if (currentInput === '0' && value !== '.') {
                if (isOperator(value)) {
                    currentInput += value;
                } else {
                    currentInput = value;
                }
            } 
            // Prevent multiple decimals in same number
            else if (value === '.') {
                let parts = currentInput.split(/[\+\-\*\/]/);
                let lastPart = parts[parts.length - 1];
                if (!lastPart.includes('.')) {
                    currentInput += value;
                }
            }
            // Prevent consecutive operators
            else if (isOperator(value) && isOperator(currentInput[currentInput.length - 1])) {
                currentInput = currentInput.slice(0, -1) + value;
            }
            // Normal append
            else {
                currentInput += value;
            }
            
            shouldResetDisplay = false;
            updateDisplay();
        }

        function isOperator(char) {
            return ['+', '-', '*', '/'].includes(char);
        }

        function calculate() {
            try {
                // Remove trailing operator if exists
                if (isOperator(currentInput[currentInput.length - 1])) {
                    currentInput = currentInput.slice(0, -1);
                }
                
                // Evaluate the expression
                let result = eval(currentInput);
                
                // Handle division by zero
                if (!isFinite(result)) {
                    currentInput = 'Error';
                } else {
                    // Round to avoid floating point issues
                    result = Math.round(result * 100000000) / 100000000;
                    currentInput = result.toString();
                }
                
                shouldResetDisplay = true;
            } catch (error) {
                currentInput = 'Error';
                shouldResetDisplay = true;
            }
            updateDisplay();
        }

        // Keyboard support
        document.addEventListener('keydown', (event) => {
            if (event.key >= '0' && event.key <= '9') {
                appendToDisplay(event.key);
            } else if (event.key === '.') {
                appendToDisplay('.');
            } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
                appendToDisplay(event.key);
            } else if (event.key === 'Enter' || event.key === '=') {
                calculate();
            } else if (event.key === 'Escape' || event.key === 'c' || event.key === 'C') {
                clearDisplay();
            } else if (event.key === 'Backspace') {
                deleteLast();
            }
        });

        // Initialize display
        updateDisplay();