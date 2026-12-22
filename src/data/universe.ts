// Which coins each strategy trades. Update the `coins` lists at every re-pick
// (MR strategies: yearly, see the Asset Re-Pick Cheat Sheet; Turtle: quarterly).
// The history page (/coins) reads src/data/coin-history.json (yearly) and turtle-history.json (quarterly): add the new list there too.
export interface UniverseRow {
  strategies: string[];
  rule: string;
  repick: string;
  coins: string;
}

export const universeAsOf = '22 December 2026';

export const universe: UniverseRow[] = [
  {
    strategies: ['ATR Mean Reversion', 'RSI Mean Reversion', 'RSI Red Legs (coins)'],
    rule:
      'One shared list: every coin that is among the 50 largest by market value now and was also among the 50 largest one and two years ago, if it can be traded as a futures contract on OKX Europe. Stablecoins, gold tokens, wrapped tokens and exchange tokens (except BNB) do not count.',
    repick: 'Yearly, around 1 January',
    coins:
      'BTC, ETH, BNB, XRP, SOL, TRX, HYPE, DOGE, LINK, ADA, XLM, BCH, LTC, NEAR, UNI, AVAX, SUI, GRAM, HBAR, TAO, SHIB, ENA, PEPE, AAVE, DOT, ALGO, ONDO, ICP, ETC, ARB, POL',
  },
  {
    strategies: ['Turtle Trend Following'],
    rule:
      'The ten coins with the highest trading volume on Binance over the last 30 days (no stablecoins), counting only coins among the 50 largest by market value at the start of the year, and only if they can be traded as a futures contract on OKX Europe. Some quarters this leaves fewer than ten.',
    repick: 'Quarterly: 1 February, 1 May, 1 August, 1 November',
    coins: 'BTC, ETH, SOL, ZEC, NEAR, XRP, BNB, SUI, DOGE, PEPE',
  },
  {
    strategies: ['Ichimoku Trend Following'],
    rule: 'Fixed',
    repick: 'Never',
    coins: 'BTC, ETH',
  },
  {
    strategies: ['RSI Red Legs (Nasdaq-100)'],
    rule: 'Fixed',
    repick: 'Never',
    coins: 'QQQ',
  },
];
