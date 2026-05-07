const countryList = {
  USD: "🇺🇸 USD - US Dollar",
  INR: "🇮🇳 INR - Indian Rupee",
  EUR: "🇪🇺 EUR - Euro",
  GBP: "🇬🇧 GBP - British Pound",
  JPY: "🇯🇵 JPY - Japanese Yen",
  AUD: "🇦🇺 AUD - Australian Dollar",
  CAD: "🇨🇦 CAD - Canadian Dollar",
  CNY: "🇨🇳 CNY - Chinese Yuan",
  RUB: "🇷🇺 RUB - Russian Ruble",
  SGD: "🇸🇬 SGD - Singapore Dollar",
  AED: "🇦🇪 AED - UAE Dirham",
  PKR: "🇵🇰 PKR - Pakistani Rupee",
  BDT: "🇧🇩 BDT - Bangladeshi Taka",
  CHF: "🇨🇭 CHF - Swiss Franc",
  NZD: "🇳🇿 NZD - New Zealand Dollar"
};

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

for(let currency in countryList){

    let option1 = document.createElement("option");
    let option2 = document.createElement("option");

    option1.value = option2.value = currency;

    option1.text = option2.text = countryList[currency];

    fromCurrency.add(option1);
    toCurrency.add(option2);
}

fromCurrency.value = "INR";
toCurrency.value = "EUR";

async function convertCurrency(){

    const amount = document.getElementById("amount").value;

    const from = fromCurrency.value;
    const to = toCurrency.value;

    const response = await fetch(
        `https://api.exchangerate-api.com/v4/latest/${from}`
    );

    const data = await response.json();

    const rate = data.rates[to];

    const convertedAmount = (amount * rate).toFixed(4);

    document.getElementById("finalAmount").value = convertedAmount;

    document.getElementById("resultText").innerHTML =
        `${convertedAmount} ${to}`;

    document.getElementById("conversionText").innerHTML =
        `${amount} ${from} = ${convertedAmount} ${to}`;

    document.getElementById("rateText").innerHTML =
        `1 ${from} = ${rate.toFixed(4)} ${to}`;
}

function swapCurrencies(){

    let temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
}

fromCurrency.addEventListener("change",convertCurrency);
toCurrency.addEventListener("change",convertCurrency);

document.getElementById("amount")
.addEventListener("input",convertCurrency);

convertCurrency();