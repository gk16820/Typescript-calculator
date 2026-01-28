import Calculator from './src/modules/Calculator';

const calc = new Calculator();
console.log('Testing evaluate after clear...');
calc.buttonPressed({ type: 'operator', value: 'clear' });
calc.buttonPressed({ type: 'operator', value: 'evaluate' });
console.log('onDisplay:', calc.onDisplay);

console.log('Testing switchPolarity after clear...');
calc.buttonPressed({ type: 'operator', value: 'clear' });
calc.buttonPressed({ type: 'operator', value: 'switchPolarity' });
console.log('onDisplay:', calc.onDisplay);

console.log('Testing decimal after clear...');
calc.buttonPressed({ type: 'operator', value: 'clear' });
calc.buttonPressed({ type: 'operator', value: '.' });
console.log('onDisplay:', calc.onDisplay);

console.log('Testing basic math...');
calc.buttonPressed({ type: 'number', value: '5' });
calc.buttonPressed({ type: 'operator', value: '+' });
calc.buttonPressed({ type: 'number', value: '3' });
calc.buttonPressed({ type: 'operator', value: 'evaluate' });
console.log('Result (expected 8):', calc.onDisplay);
