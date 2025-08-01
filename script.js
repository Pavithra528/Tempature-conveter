document.getElementById('convertButton').addEventListener('click', convertTemperature);

function convertTemperature() {
  const inputTemp = parseFloat(document.getElementById('inputTemp').value);
  const inputUnit = document.getElementById('inputUnit').value;

  let celsius, fahrenheit, kelvin;

  if (isNaN(inputTemp)) {
    alert('Please enter a valid temperature');
    return;
  }

  // Convert based on the selected unit
  if (inputUnit === 'C') {
    celsius = inputTemp;
    fahrenheit = (inputTemp * 9/5) + 32;
    kelvin = inputTemp + 273.15;
  } else if (inputUnit === 'F') {
    celsius = (inputTemp - 32) * 5/9;
    fahrenheit = inputTemp;
    kelvin = (inputTemp - 32) * 5/9 + 273.15;
  } else if (inputUnit === 'K') {
    celsius = inputTemp - 273.15;
    fahrenheit = (inputTemp - 273.15) * 9/5 + 32;
    kelvin = inputTemp;
  }

  // Update the DOM with converted values
  document.getElementById('celsiusOutput').textContent = celsius.toFixed(2);
  document.getElementById('fahrenheitOutput').textContent = fahrenheit.toFixed(2);
  document.getElementById('kelvinOutput').textContent = kelvin.toFixed(2);
}
