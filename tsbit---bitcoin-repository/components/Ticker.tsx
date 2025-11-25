import React, { useEffect, useState } from 'react';
import { TickerData } from '../types';
import { fetchBitcoinData } from '../services/bitcoinService';
import { Activity, Box, DollarSign } from 'lucide-react';

const Ticker: React.FC = () => {
  const [data, setData] = useState<TickerData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchBitcoinData();
      if (result) {
        setData(result);
      }
      setLoading(false);
    };

    loadData();
    // Refresh every 60 seconds
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="w-full h-8 bg-slate-900 text-gray-400 text-xs flex items-center justify-center">Carregando dados da rede...</div>;
  }

  if (!data) {
    return <div className="w-full h-8 bg-slate-900 text-red-400 text-xs flex items-center justify-center">Erro ao carregar dados.</div>;
  }

  return (
    <div className="w-full bg-slate-900 border-b border-slate-800 text-white text-xs md:text-sm py-2 overflow-hidden relative">
      <div className="container mx-auto px-4 flex justify-center md:justify-between items-center gap-6 font-mono tracking-wide">
        <div className="flex items-center gap-2">
          <DollarSign className="w-3 h-3 text-bitcoin-orange" />
          <span className="text-gray-400">USD:</span>
          <span className="font-bold">${data.usd.toLocaleString()}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-bitcoin-orange font-bold">R$</span>
          <span className="text-gray-400">BRL:</span>
          <span className="font-bold">R${data.brl.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-2 hidden md:flex">
          <Box className="w-3 h-3 text-bitcoin-orange" />
          <span className="text-gray-400">Bloco:</span>
          <span className="font-bold text-bitcoin-orange">{data.blockHeight.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Ticker;