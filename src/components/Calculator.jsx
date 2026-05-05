import React, { useState, useEffect } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [expression, setExpression] = useState('');

  const calculate = (a, b, op) => {
    const num1 = parseFloat(a);
    const num2 = parseFloat(b);
    if (isNaN(num1) || isNaN(num2)) return null;

    switch (op) {
      case '+': return num1 + num2;
      case '-': return num1 - num2;
      case '×': return num1 * num2;
      case '÷': return num2 === 0 ? 'Error' : num1 / num2;
      default: return null;
    }
  };

  const handleNum = (num) => {
    if (waitingForNewValue) {
      setCurrentValue(String(num));
      setWaitingForNewValue(false);
    } else {
      setCurrentValue(currentValue === '0' ? String(num) : currentValue + num);
    }
  };

  const handleDot = () => {
    if (waitingForNewValue) {
      setCurrentValue('0.');
      setWaitingForNewValue(false);
    } else if (!currentValue.includes('.')) {
      setCurrentValue(currentValue + '.');
    }
  };

  const handleOperator = (nextOperator) => {
    if (currentValue === 'Error') {
      setCurrentValue('0');
      setPreviousValue(null);
      setOperator(null);
      setExpression('');
      return;
    }

    const inputValue = parseFloat(currentValue);

    if (previousValue == null) {
      setPreviousValue(inputValue);
      setExpression(`${inputValue} ${nextOperator}`);
    } else if (operator) {
      const result = calculate(previousValue, inputValue, operator);
      setCurrentValue(String(result));
      setPreviousValue(result === 'Error' ? null : result);
      setExpression(`${result} ${nextOperator}`);
    }

    setWaitingForNewValue(true);
    setOperator(nextOperator);
  };

  const handleEqual = () => {
    if (!operator || previousValue == null) return;
    
    const inputValue = parseFloat(currentValue);
    const result = calculate(previousValue, inputValue, operator);
    
    setCurrentValue(String(result));
    setExpression(`${previousValue} ${operator} ${inputValue} =`);
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(true);
  };

  const handleClear = () => {
    setCurrentValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForNewValue(false);
    setExpression('');
  };

  const handleToggleSign = () => {
    setCurrentValue(String(parseFloat(currentValue) * -1));
  };

  const handlePercent = () => {
    setCurrentValue(String(parseFloat(currentValue) / 100));
  };

  const handleScientific = (func) => {
    let val = parseFloat(currentValue);
    let res = 0;
    
    switch(func) {
      case 'sin': res = Math.sin(val); setExpression(`sin(${val})`); break;
      case 'cos': res = Math.cos(val); setExpression(`cos(${val})`); break;
      case 'tan': res = Math.tan(val); setExpression(`tan(${val})`); break;
      case 'log': res = Math.log10(val); setExpression(`log(${val})`); break;
      case 'sqrt': res = Math.sqrt(val); setExpression(`√(${val})`); break;
      default: break;
    }
    
    // Handle floating point precision issues nicely
    res = Math.round(res * 100000000) / 100000000;
    setCurrentValue(String(res));
    setWaitingForNewValue(true);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') handleNum(e.key);
      if (e.key === '.') handleDot();
      if (e.key === '=' || e.key === 'Enter') { e.preventDefault(); handleEqual(); }
      if (e.key === 'Backspace') {
        setCurrentValue(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
      }
      if (e.key === 'Escape') handleClear();
      if (e.key === '+') handleOperator('+');
      if (e.key === '-') handleOperator('-');
      if (e.key === '*') handleOperator('×');
      if (e.key === '/') { e.preventDefault(); handleOperator('÷'); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentValue, previousValue, operator, waitingForNewValue]);

  // Format display to look nice (commas)
  const formatDisplay = (val) => {
    if (val === 'Error' || val === 'NaN') return 'Error';
    if (val === '-') return '-0'; // Handle typing negative sign
    
    const [int, dec] = String(val).split('.');
    const formattedInt = new Intl.NumberFormat('en-US').format(int);
    return dec !== undefined ? `${formattedInt}.${dec}` : formattedInt;
  };

  return (
    <div className="calculator-container">
      <div className="display">
        <div className="expression">{expression}</div>
        <div className="result">{formatDisplay(currentValue)}</div>
      </div>
      
      <div className="scientific-row">
        <button className="btn sci action" onClick={() => handleScientific('sin')}>sin</button>
        <button className="btn sci action" onClick={() => handleScientific('cos')}>cos</button>
        <button className="btn sci action" onClick={() => handleScientific('tan')}>tan</button>
        <button className="btn sci action" onClick={() => handleScientific('log')}>log</button>
      </div>

      <div className="keypad">
        <button className="btn action" onClick={handleClear}>AC</button>
        <button className="btn action" onClick={handleToggleSign}>+/-</button>
        <button className="btn action" onClick={handlePercent}>%</button>
        <button className={`btn operator ${operator === '÷' && waitingForNewValue ? 'active' : ''}`} onClick={() => handleOperator('÷')}>÷</button>
        
        <button className="btn" onClick={() => handleNum('7')}>7</button>
        <button className="btn" onClick={() => handleNum('8')}>8</button>
        <button className="btn" onClick={() => handleNum('9')}>9</button>
        <button className={`btn operator ${operator === '×' && waitingForNewValue ? 'active' : ''}`} onClick={() => handleOperator('×')}>×</button>
        
        <button className="btn" onClick={() => handleNum('4')}>4</button>
        <button className="btn" onClick={() => handleNum('5')}>5</button>
        <button className="btn" onClick={() => handleNum('6')}>6</button>
        <button className={`btn operator ${operator === '-' && waitingForNewValue ? 'active' : ''}`} onClick={() => handleOperator('-')}>-</button>
        
        <button className="btn" onClick={() => handleNum('1')}>1</button>
        <button className="btn" onClick={() => handleNum('2')}>2</button>
        <button className="btn" onClick={() => handleNum('3')}>3</button>
        <button className={`btn operator ${operator === '+' && waitingForNewValue ? 'active' : ''}`} onClick={() => handleOperator('+')}>+</button>
        
        <button className="btn zero" onClick={() => handleNum('0')}>0</button>
        <button className="btn" onClick={handleDot}>.</button>
        <button className="btn equals" onClick={handleEqual}>=</button>
      </div>
    </div>
  );
};

export default Calculator;
