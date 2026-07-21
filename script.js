const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const convertButton = document.getElementById('convertButton');
const rateInfo = document.getElementById('rateInfo');
const convertedAmount = document.getElementById('convertedAmount');

const currencies = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD'];
const fallbackRates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  INR: 84.5,
  JPY: 155.8,
  AUD: 1.54,
  CAD: 1.36
};
let rates = { ...fallbackRates };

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

function updateResult() {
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

async function fetchRates() {
  try {
    const response = await fetch('https://api.frankfurter.app/latest?from=USD');

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();

    if (data && data.rates) {
      rates = { USD: 1, ...data.rates };
      rateInfo.textContent = `Live rates loaded • Base: ${data.base}`;
      updateResult();
      return;
    }

    throw new Error('Invalid exchange-rate payload');
  } catch (error) {
    rates = { ...fallbackRates };
    rateInfo.textContent = 'Using fallback rates • live feed unavailable';
    updateResult();
    console.error(error);
  }
}

function init() {
  populateCurrencyOptions();
  updateResult();
  fetchRates();
  setInterval(fetchRates, 30000);
}

convertButton.addEventListener('click', updateResult);
amountInput.addEventListener('input', updateResult);
fromCurrencySelect.addEventListener('change', updateResult);
toCurrencySelect.addEventListener('change', updateResult);

document.addEventListener('DOMContentLoaded', init);
