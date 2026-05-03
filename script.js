const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

/* 🌍 DATA */
const countryList = {
  USD: { code: "US", name: "US Dollar" },
  INR: { code: "IN", name: "Indian Rupee" },
  EUR: { code: "FR", name: "Euro" },
  GBP: { code: "GB", name: "British Pound" },
  JPY: { code: "JP", name: "Japanese Yen" },
  AUD: { code: "AU", name: "Australian Dollar" },
  CAD: { code: "CA", name: "Canadian Dollar" },
  CNY: { code: "CN", name: "Chinese Yuan" },
  SGD: { code: "SG", name: "Singapore Dollar" },
  AED: { code: "AE", name: "UAE Dirham" },
  NZD: { code: "NZ", name: "New Zealand Dollar" },
  ZAR: { code: "ZA", name: "South African Rand" },
  CHF: { code: "CH", name: "Swiss Franc" },
  HKD: { code: "HK", name: "Hong Kong Dollar" },
  SEK: { code: "SE", name: "Swedish Krona" },
  NOK: { code: "NO", name: "Norwegian Krone" },
  DKK: { code: "DK", name: "Danish Krone" },
  RUB: { code: "RU", name: "Russian Ruble" },
  BRL: { code: "BR", name: "Brazilian Real" },
  MXN: { code: "MX", name: "Mexican Peso" }
};

/* LOAD DROPDOWN */
for (let code in countryList) {
    let currency = countryList[code];

    let option1 = new Option(`${code} - ${currency.name}`, code);
    let option2 = new Option(`${code} - ${currency.name}`, code);

    fromCurrency.add(option1);
    toCurrency.add(option2);
}

fromCurrency.value = "USD";
toCurrency.value = "INR";

/* 🔥 FLAG FIX */
function updateFlag(img, currencyCode) {
    let countryCode = countryList[currencyCode].code.toLowerCase();
    img.src = `https://flagcdn.com/48x36/${countryCode}.png`;
}

updateFlag(fromFlag, fromCurrency.value);
updateFlag(toFlag, toCurrency.value);

fromCurrency.addEventListener("change", () => {
    updateFlag(fromFlag, fromCurrency.value);
});

toCurrency.addEventListener("change", () => {
    updateFlag(toFlag, toCurrency.value);
});

/* 🔥 CONVERT */
async function convert() {
    let amount = document.getElementById("amount").value;

    if (amount === "") {
        alert("Enter amount");
        return;
    }

    let url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency.value}`;
    let res = await fetch(url);
    let data = await res.json();

    let rate = data.rates[toCurrency.value];
    let result = amount * rate;

    document.getElementById("result").innerText =
        `${amount} ${fromCurrency.value} = ${result.toFixed(2)} ${toCurrency.value}`;
}