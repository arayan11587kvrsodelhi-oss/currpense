const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const convertButton = document.getElementById('convertButton');
const resultBox = document.getElementById('resultBox');
const rateInfo = document.getElementById('rateInfo');
const convertedAmount = document.getElementById('convertedAmount');

const currencies = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD'];
let rates = {};

function populateCurrencyOptions() {
  currencies.forEach((code) => {
    const option1 = document.createElement('option');
    option1.value = code;
    option1.textContent = code;
    fromCurrencySelect.appendChild(option1.cloneNode(true));

    const option2 = document.createElement('option');
    option2.value = code;
    option2.textContent = code;
    toCurrencySelect.appendChild(option2);
  });

  fromCurrencySelect.value = 'USD';
  toCurrencySelect.value = 'INR';
}

async function fetchRates() {
  try {
    const response = await fetch('https://api.frankfurter.app/latest?from=USD');
    const data = await response.json();

    if (data && data.rates) {
      rates = { USD: 1, ...data.rates };
      rateInfo.textContent = `Live rates loaded • Base: ${data.base}`;
      convert();
    }
  } catch (error) {
    rateInfo.textContent = 'Unable to load live rates. Please try again.';
    console.error(error);
  }
}

function convert() {
  const amount = parseFloat(amountInput.value) || 0;
  const from = fromCurrencySelect.value;
  const to = toCurrencySelect.value;

  if (!rates[from] || !rates[to]) {
    convertedAmount.textContent = '0.00';
    return;
  }

  const converted = (amount / rates[from]) * rates[to];
  convertedAmount.textContent = `${converted.toFixed(2)} ${to}`;
  rateInfo.textContent = `1 ${from} = ${(rates[to] / rates[from]).toFixed(4)} ${to}`;
}

convertButton.addEventListener('click', convert);
amountInput.addEventListener('input', convert);
fromCurrencySelect.addEventListener('change', convert);
toCurrencySelect.addEventListener('change', convert);

populateCurrencyOptions();
fetchRates();
setInterval(fetchRates, 30000);
