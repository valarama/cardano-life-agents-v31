import type { NextApiRequest, NextApiResponse } from 'next';

// Real DeFi Data from DeFiLlama API
const DEFILLAMA_URL = 'https://api.llama.fi';

// Cardano Protocol Slugs on DeFiLlama
const CARDANO_PROTOCOLS = {
  minswap: 'minswap',
  sundaeswap: 'sundaeswap',
  liqwid: 'liqwid-finance',
  indigo: 'indigo-protocol',
  wingriders: 'wingriders',
  spectrum: 'spectrum-finance',
  muesliswap: 'muesliswap',
  genius: 'genius-yield'
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { action, protocol } = req.query;

  try {
    let data;

    switch (action) {
      // Get All Cardano Protocols TVL
      case 'cardano-tvl':
        const tvlRes = await fetch(`${DEFILLAMA_URL}/chains`);
        const chains = await tvlRes.json();
        const cardanoData = chains.find((c: any) => c.name === 'Cardano');
        data = {
          chain: 'Cardano',
          tvl: cardanoData?.tvl || 0,
          change_24h: cardanoData?.change_1d || 0,
          change_7d: cardanoData?.change_7d || 0
        };
        break;

      // Get Specific Protocol Data
      case 'protocol':
        const slug = CARDANO_PROTOCOLS[protocol as keyof typeof CARDANO_PROTOCOLS] || protocol;
        const protocolRes = await fetch(`${DEFILLAMA_URL}/protocol/${slug}`);
        const protocolData = await protocolRes.json();
        data = {
          name: protocolData.name,
          tvl: protocolData.tvl,
          change_24h: protocolData.change_1d,
          change_7d: protocolData.change_7d,
          category: protocolData.category,
          chains: protocolData.chains,
          url: protocolData.url,
          twitter: protocolData.twitter,
          description: protocolData.description
        };
        break;

      // Get All Cardano DeFi Protocols
      case 'all-protocols':
        const allRes = await fetch(`${DEFILLAMA_URL}/protocols`);
        const allProtocols = await allRes.json();
        const cardanoProtocols = allProtocols.filter((p: any) => 
          p.chains?.includes('Cardano') && p.tvl > 100000
        );
        data = cardanoProtocols.map((p: any) => ({
          name: p.name,
          slug: p.slug,
          tvl: p.tvl,
          change_24h: p.change_1d,
          change_7d: p.change_7d,
          category: p.category,
          url: p.url
        })).sort((a: any, b: any) => b.tvl - a.tvl);
        break;

      // Get Yields/APY Data
      case 'yields':
        const yieldsRes = await fetch(`${DEFILLAMA_URL}/pools`);
        const pools = await yieldsRes.json();
        const cardanoPools = pools.data.filter((p: any) => 
          p.chain === 'Cardano' && p.tvlUsd > 100000
        );
        data = cardanoPools.map((p: any) => ({
          pool: p.pool,
          project: p.project,
          symbol: p.symbol,
          tvl: p.tvlUsd,
          apy: p.apy,
          apyBase: p.apyBase,
          apyReward: p.apyReward,
          rewardTokens: p.rewardTokens
        })).sort((a: any, b: any) => b.tvl - a.tvl).slice(0, 20);
        break;

      // Get Stablecoins on Cardano
      case 'stablecoins':
        const stableRes = await fetch(`${DEFILLAMA_URL}/stablecoins?includePrices=true`);
        const stables = await stableRes.json();
        const cardanoStables = stables.peggedAssets.filter((s: any) => 
          s.chains?.Cardano
        );
        data = cardanoStables.map((s: any) => ({
          name: s.name,
          symbol: s.symbol,
          pegMechanism: s.pegMechanism,
          circulating: s.circulating?.peggedUSD,
          price: s.price
        }));
        break;

      // Get DEX Volume
      case 'dex-volume':
        const dexRes = await fetch(`${DEFILLAMA_URL}/overview/dexs/Cardano`);
        const dexData = await dexRes.json();
        data = {
          totalVolume24h: dexData.totalVolume24h,
          totalVolume7d: dexData.totalVolume7d,
          change_24h: dexData.change_1d,
          protocols: dexData.protocols?.map((p: any) => ({
            name: p.name,
            volume24h: p.totalVolume24h,
            change_24h: p.change_1d
          }))
        };
        break;

      default:
        return res.status(400).json({ error: 'Invalid action' });
    }

    return res.status(200).json({ 
      success: true, 
      data,
      timestamp: new Date().toISOString(),
      source: 'DeFiLlama'
    });

  } catch (error: any) {
    console.error('DeFi API error:', error);
    return res.status(500).json({ 
      error: 'DeFi API error', 
      message: error.message 
    });
  }
}
