const display = document.getElementById('display');
    const historyBox = document.getElementById('history');
    let currentInput = '';

    function updateDisplay(){
      display.textContent = currentInput || '0';
    }

    function appendNumber(num){
      currentInput += num;
      updateDisplay();
    }

    function appendOperator(op){
      if(currentInput === '') return;
      const lastChar = currentInput.slice(-1);
      if(['+','-','*','/','%','**'].includes(lastChar)){
        currentInput = currentInput.slice(0,-1) + op;
      } else {
        currentInput += op;
      }
      updateDisplay();
    }

    function clearDisplay(){
      currentInput = '';
      updateDisplay();
    }

    function calculate(){
      try{
        const result = eval(currentInput);
        historyBox.innerHTML += `<div>${currentInput} = ${result}</div>`;
        currentInput = result.toString();
      }catch{
        currentInput = 'Error';
      }
      updateDisplay();
    }

    // Keyboard support
    document.addEventListener('keydown', (e)=>{
      if(!isNaN(e.key) || e.key === '.') appendNumber(e.key);
      if(['+','-','*','/','%'].includes(e.key)) appendOperator(e.key);
      if(e.key === 'Enter' || e.key === '=') calculate();
      if(e.key === 'Backspace'){
        currentInput = currentInput.slice(0,-1);
        updateDisplay();
      }
      if(e.key.toLowerCase() === 'c') clearDisplay();
    });

    // Theme toggle
    function toggleTheme(){
      document.body.classList.toggle('dark');
    }