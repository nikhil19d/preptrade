import express from "express"

const app = express()
app.get('/', async (req, res) => {
  const depth = await fetch('https://api.binance.com/api/v3/exchangeInfo')
  const data = await depth.json()
  const sym = data.symbols.filter(
    (s: any) =>
      s.status === "TRADING" &&
      s.isSpotTradingAllowed &&
      s.quoteAsset === "BTC"
  ).map(
    (s: any) => ({
      symbol: s.symbol,
      quote: s.quote,
      price: s.price
    })
  )
  return res.status(200).json({
    message: sym,
    success: true
  })
})
export default app
