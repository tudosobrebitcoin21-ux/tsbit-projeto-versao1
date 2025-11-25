
import { TickerData } from '../types';

export const fetchBitcoinData = async (): Promise<TickerData | null> => {
  try {
    // 1. Fetch Prices (Coingecko)
    const priceResponse = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd,brl'
    );
    const priceJson = await priceResponse.json();

    // 2. Fetch Block Height (Mempool)
    const blockHeightResponse = await fetch('https://mempool.space/api/blocks/tip/height');
    const blockHeightText = await blockHeightResponse.text();
    const currentHeight = parseInt(blockHeightText, 10);

    // 3. Fetch Recommended Fees (Mempool)
    const feesResponse = await fetch('https://mempool.space/api/v1/fees/recommended');
    const feesJson = await feesResponse.json();
    const avgFee = feesJson.halfHourFee || feesJson.hourFee || 0;

    // 4. Fetch Last Block Time (Mempool)
    const blocksResponse = await fetch('https://mempool.space/api/v1/blocks');
    const blocksJson = await blocksResponse.json();
    const lastBlockTime = blocksJson[0]?.timestamp || Math.floor(Date.now() / 1000);

    // 5. Calculate Mayer Multiple
    let mayerMultiple = 0;
    try {
      const historyResponse = await fetch(
        'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=201&interval=daily'
      );
      const historyJson = await historyResponse.json();
      const pricesArray = historyJson.prices || [];
      
      if (pricesArray.length >= 200) {
        const last200 = pricesArray.slice(-200);
        const sum = last200.reduce((acc: number, curr: any) => acc + curr[1], 0);
        const movingAverage = sum / 200;
        const currentPrice = priceJson.bitcoin.usd;
        if (movingAverage > 0) {
          mayerMultiple = parseFloat((currentPrice / movingAverage).toFixed(2));
        }
      }
    } catch (error) {
      console.error("Error calculating Mayer Multiple:", error);
      mayerMultiple = 0; 
    }

    // 6. Calculate Halving Data
    // Halving happens every 210,000 blocks. Next target is 840,000 (already passed in 2024), then 1,050,000.
    const halvingInterval = 210000;
    // Find next halving height
    const nextHalvingHeight = (Math.floor(currentHeight / halvingInterval) + 1) * halvingInterval;
    const blocksToHalving = nextHalvingHeight - currentHeight;
    
    // Estimate time: Blocks * 10 minutes
    const minutesToHalving = blocksToHalving * 10;
    const now = new Date();
    const halvingDateObj = new Date(now.getTime() + minutesToHalving * 60000);
    
    // Format date (e.g., "Abr 2028")
    const halvingDate = halvingDateObj.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });

    // Mock MVRV
    const mockMvrv = 1.8 + (Math.random() * 0.1);

    if (priceJson.bitcoin) {
      return {
        usd: priceJson.bitcoin.usd,
        brl: priceJson.bitcoin.brl,
        blockHeight: currentHeight,
        fees: avgFee,
        lastBlockTime: lastBlockTime,
        mayerMultiple: mayerMultiple,
        mvrv: parseFloat(mockMvrv.toFixed(2)),
        blocksToHalving,
        halvingDate
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching Bitcoin data:", error);
    return null;
  }
};
