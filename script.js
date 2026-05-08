async function convertCurrency() {

    const amount = document.getElementById("amount").value;

    const fromCurrency =
        document.getElementById("fromCurrency").value;

    const toCurrency =
        document.getElementById("toCurrency").value;

    const url =
    `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        const rate = data.rates[toCurrency];

        const convertedAmount = amount * rate;

        document.getElementById("result").innerHTML =
            `${amount} ${fromCurrency} =
             ${convertedAmount.toFixed(2)} ${toCurrency}`;
    }

    catch(error) {

        document.getElementById("result").innerHTML =
            "Error fetching exchange rates";
    }
}