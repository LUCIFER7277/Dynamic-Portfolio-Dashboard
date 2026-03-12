const express = require("express");
const router = express.Router();
const {fetchCMP} = require("../services/yahooService");
const {fetchPEAndEPS} = require("../services/googleService");
const {get, set} = require("../cache/cacheManager");
const portfolio = require("../data/portfolio");

router.get("/portfolio", async (req, res) => {
try 
{
    const totalInvestment = portfolio.reduce(
        (sum, stock) => sum + stock.purchasePrice * stock.qty, 0);

        const enrichedStocks = await Promise.all(
            portfolio.map(async (stock) => {
                const cacheKey = `stock_${stock.exchange}`;
                let liveData = get(cacheKey);
                if(!liveData)
                {
                    const [cmpData, peData] = await Promise.all([
                        fetchCMP(stock.exchange),
                        fetchPEAndEPS(stock.googleSymbol),
                    ]);
                   liveData = {
                        cmp : cmpData.cmp,
                        peRatio : peData.peRatio,
                        eps : peData.eps,
                    };
                    set(cacheKey, liveData);
                }
                const investment = stock.purchasePrice * stock.qty;
                const cmp = liveData?.cmp ?? null;
                const presentValue = cmp != null ? cmp * stock.qty : null;
                const gainLoss = presentValue != null ? parseFloat((presentValue - investment).toFixed(2)) : null;
                const gainLossPercent = gainLoss != null ? (gainLoss / investment) * 100 : null;

                return {
                    ...stock,
                    investment,
                    portfolioPercent : ((investment / totalInvestment) * 100). toFixed(2),
                    cmp,
                    presentValue,
                    gainLoss,
                    gainLossPercent : gainLossPercent != null? gainLossPercent.toFixed(2) : null,
                    peRatio : liveData?.peRatio ?? null,
                    latestEarnings : liveData?.eps ?? null,
                };
            })
        );
        res.json({
            success : true,
            data : enrichedStocks,
            totalInvestment
        });
    }
        catch (error)
        {
            res.status(500).json({ success: false, error: error.message });
        }

});

module.exports = router;