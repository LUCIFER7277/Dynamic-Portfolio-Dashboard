const axios = require("axios");
const cheerio = require("cheerio");

function googleURL(symbol)
{
    const isNumeric = /^\d+$/.test(String(symbol));
    const exchange = isNumeric ? "BOM" : "NSE";
    return `https://www.google.com/finance/quote/${symbol}:${exchange}`;
}

async function fetchPEAndEPS(googleSymbol)
{
    try
    {
        const url = googleURL(googleSymbol);
        const response = await axios.get(url, {
            headers : {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
                "Accept-Language": "en-US,en;q=0.9",
            },
            timeout : 10000,
        });

        const $ = cheerio.load(response.data);
        let peRatio = null;
        $(".mfs7Fc").each((i, el) => {
            const label = $(el).text().trim();
            const value = $(el).parent().parent().find(".P6K39c").first().text().trim();
            if(label === "P/E ratio")
            {
                peRatio = parseFloat(value.replace(/,/g, ""));
            }
        });
        let eps = null;
        const bodyText = $("body").text();
        const dataPattern = /[\d.]+,\d+,"INR",([\d.]+),([\d.]+),\d+,([\d.]+)/;
        const match = bodyText.match(dataPattern);

        if(match)
        {
            const peFromData = parseFloat(match[1]);
            eps = parseFloat(match[3]);

            if(!peRatio && peFromData)
            {
                peRatio = peFromData;
            }
        }
        return {peRatio, eps, error: null};
    }
    catch (error)
    {
        console.error(`Google Finance error for ${googleSymbol} :`, error.message);
        return {peRatio : null, eps : null, error : error.message};
    }
}
module.exports = {fetchPEAndEPS};
