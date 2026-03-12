const axios = require("axios");

async function fetchFromYahoo(symbol) 
{
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}`;
    const response = await axios.get(url, {
        headers: 
        {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36",
            "Accept": "application/json",
            "Accept-Language": "en-US,en;q=0.9",
        },
        timeout: 10000,
    });

    const result = response.data.chart.result[0];
    const price = result.meta.regularMarketPrice;

    if (!price || price > 1000000) 
    {
        throw new Error(`Unrealistic price value: ${price}`);
    }

    return price;
}

async function fetchCMP(exchangeCode) 
{
    const code = String(exchangeCode);
    const isNumeric = /^\d+$/.test(code);
    
    const symbolsToTry = isNumeric
        ? [`${code}.BO`, `${code}.NS`]  
        : [`${code}.NS`, `${code}.BO`];  
    for (const symbol of symbolsToTry) 
        {
        try 
        {
            const price = await fetchFromYahoo(symbol);
            console.log(`✅ ${exchangeCode} → ${symbol}: ₹${price}`);
            return { cmp: price, symbol, error: null };
        } catch (error) 
        {
            console.log(`${exchangeCode} → ${symbol} failed: ${error.message}`);
        }
    }

    // Both failed
    console.log(`${exchangeCode}: all attempts failed`);
    return { cmp: null, symbol: exchangeCode, error: "All symbol formats failed" };
}

module.exports = { fetchCMP };