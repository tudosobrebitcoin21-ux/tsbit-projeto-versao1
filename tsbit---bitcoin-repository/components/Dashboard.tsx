
import React, { useEffect, useState } from 'react';
import { TickerData } from '../types';
import { fetchBitcoinData } from '../services/bitcoinService';
import { 
  TrendingUp, Box, BookOpen, FileText, ExternalLink, PlayCircle, 
  Activity, BarChart3, Clock, Zap, Youtube, DollarSign, Coins, Globe, LineChart, Hourglass, Mail 
} from 'lucide-react';

export const LeadCaptureCard = () => (
  <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl border border-slate-700 shadow-lg p-6 relative overflow-hidden group flex flex-col flex-grow min-h-[200px]">
    <div className="absolute top-0 right-0 w-40 h-40 bg-bitcoin-orange rounded-full blur-[60px] opacity-20 -mr-10 -mt-10 pointer-events-none group-hover:opacity-30 transition-opacity duration-500"></div>
    
    <div className="relative z-10 flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-bitcoin-orange text-white rounded-lg shadow-md transform group-hover:scale-110 transition-transform duration-300">
             <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">CLUBE TSBit</h2>
        </div>
        <p className="text-slate-300 mb-6 text-sm leading-relaxed">
          Não perca novos Cards! Insira seu e-mail para receber notificações sempre que adicionarmos novos recursos e ferramentas Bitcoiner.
        </p>
      </div>
      
      <a 
        href="https://docs.google.com/forms/d/e/1FAIpQLScKzPsZCyZaCHrlhoqgpcjlBoJE-lWqAH7p2Mp_dJz9uqxJyQ/viewform?usp=header" 
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-3 bg-bitcoin-orange hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg hover:shadow-orange-500/20 transition-all text-center uppercase tracking-wide text-sm transform hover:-translate-y-0.5 mt-auto"
      >
        CADASTRAR
      </a>
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<TickerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeSinceBlock, setTimeSinceBlock] = useState<string>('...');

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchBitcoinData();
      if (result) {
        setData(result);
      }
      setLoading(false);
    };

    loadData();
    const interval = setInterval(loadData, 300000); 
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!data?.lastBlockTime) return;
    const updateTime = () => {
      const now = Math.floor(Date.now() / 1000);
      const diff = now - data.lastBlockTime;
      if (diff < 60) {
        setTimeSinceBlock(`${diff}s`);
      } else {
        setTimeSinceBlock(`${Math.floor(diff / 60)}min`);
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, [data?.lastBlockTime]);

  const calculateTxCostUSD = (satsPerVByte: number, priceUsd: number) => {
    const txSizeVBytes = 140;
    const totalSats = satsPerVByte * txSizeVBytes;
    const costUsd = (totalSats * priceUsd) / 100_000_000;
    return costUsd.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 });
  };

  const calculateSatsPerReal = (priceBrl: number) => {
    if (!priceBrl) return 0;
    return Math.floor(100_000_000 / priceBrl);
  };

  return (
    <section className="bg-gray-100 border-b border-gray-200 py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* COLUMN 1: EDUCACIONAL */}
          <div className="flex flex-col space-y-4 h-full">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-2 border-b border-gray-200 pb-2 lg:border-0 lg:pb-0">
              <BookOpen className="w-4 h-4 text-bitcoin-orange" />
              Novo no Bitcoin?
            </h3>
            <div className="space-y-3">
              <a href="https://bitcoin.org/files/bitcoin-paper/bitcoin_pt_br.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:border-bitcoin-orange hover:shadow-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-50 text-bitcoin-orange rounded-lg group-hover:bg-bitcoin-orange group-hover:text-white transition-colors">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 text-sm">Whitepaper (PT-BR)</span>
                    <span className="text-xs text-gray-500">O documento original de Satoshi.</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-bitcoin-orange" />
              </a>
              <a href="https://www.youtube.com/watch?v=pTgQ6Z_ozf0&list=PLfkef9mW2Y6I6ZWThTYgOgcrAU9aMsgvg" target="_blank" rel="noopener noreferrer" className="block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-bitcoin-orange transition-all overflow-hidden group relative">
                <div className="relative h-32 w-full overflow-hidden">
                  <img src="https://img.youtube.com/vi/pTgQ6Z_ozf0/mqdefault.jpg" alt="BTC for All" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Youtube className="w-5 h-5 text-white fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-3">
                  <span className="block font-bold text-slate-800 text-sm mb-1 group-hover:text-bitcoin-orange transition-colors">BTC for All: Curso Introdutório</span>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Créditos: <span className="text-slate-600">Area Bitcoin</span></span>
                    <ExternalLink className="w-3 h-3 text-gray-300" />
                  </div>
                </div>
              </a>
              <a href="https://bitcoin.org/pt_BR/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:border-bitcoin-orange hover:shadow-md transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 text-slate-700 rounded-lg group-hover:bg-bitcoin-orange group-hover:text-white transition-colors">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block font-bold text-slate-800 text-sm">Bitcoin.org</span>
                    <span className="text-xs text-gray-500">Site oficial com recursos introdutórios.</span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-bitcoin-orange" />
              </a>
              <div className="flex items-center justify-center p-6 bg-gray-50 rounded-xl border border-dashed border-gray-300 text-center">
                <span className="text-xs text-gray-400 font-medium">Em breve: Ebook exclusivo TSBit</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2: DADOS FINANCEIROS */}
          <div className="flex flex-col space-y-4 h-full">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-2 border-b border-gray-200 pb-2 lg:border-0 lg:pb-0">
              <BarChart3 className="w-4 h-4 text-green-500" />
              Dados Financeiros
            </h3>
            <div className="flex flex-col gap-3 h-full">
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <div>
                     <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">Preço (USD)</span>
                     <div className="text-xl font-bold text-slate-800 font-mono tracking-tight">{loading ? "..." : `$${data?.usd.toLocaleString()}`}</div>
                  </div>
                  <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-green-500">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <span className="text-[10px] text-gray-300 text-right mt-1">Fonte: CoinGecko</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <div>
                     <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">Preço (BRL)</span>
                     <div className="text-xl font-bold text-slate-800 font-mono tracking-tight">{loading ? "..." : `R$${data?.brl.toLocaleString()}`}</div>
                  </div>
                   <div className="h-10 w-10 bg-green-50 rounded-full flex items-center justify-center text-green-500 font-bold text-xs">BRL</div>
                </div>
                <span className="text-[10px] text-gray-300 text-right mt-1">Fonte: CoinGecko</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <div>
                     <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">Sats por R$ 1,00</span>
                     <div className="text-xl font-bold text-bitcoin-orange font-mono tracking-tight">{loading ? "..." : calculateSatsPerReal(data?.brl || 0).toLocaleString()}</div>
                  </div>
                   <div className="h-10 w-10 bg-orange-50 rounded-full flex items-center justify-center text-bitcoin-orange">
                    <Coins className="w-5 h-5" />
                  </div>
                </div>
                <span className="text-[10px] text-gray-300 text-right mt-1">Fonte: CoinGecko (Calc)</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <div>
                     <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">Múltiplo de Mayer</span>
                     <div className="text-xl font-bold text-blue-600 font-mono tracking-tight">{loading || !data?.mayerMultiple ? "..." : data.mayerMultiple}</div>
                  </div>
                  <div className="h-10 w-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 relative">
                    <LineChart className="w-5 h-5" />
                  </div>
                </div>
                <span className="text-[10px] text-gray-300 text-right mt-1">Fonte: CoinGecko (Calc)</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between relative">
                <div className="flex items-center justify-between">
                  <div>
                     <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">MVRV Z-Score</span>
                     <div className="text-xl font-bold text-purple-600 font-mono tracking-tight">{loading ? "..." : data?.mvrv}</div>
                  </div>
                   <div className="h-10 w-10 bg-purple-50 rounded-full flex items-center justify-center text-purple-500">
                    <Activity className="w-5 h-5" />
                  </div>
                </div>
                <span className="text-[10px] text-gray-300 text-right mt-1">Fonte: LookIntoBitcoin</span>
              </div>
            </div>
          </div>

          {/* COLUMN 3: DADOS DA REDE */}
          <div className="flex flex-col space-y-4 h-full">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-2 border-b border-gray-200 pb-2 lg:border-0 lg:pb-0">
              <Box className="w-4 h-4 text-blue-500" />
              Dados da Rede
              <span className="text-[10px] text-gray-400 lowercase font-normal ml-auto">(Fonte: Mempool.space)</span>
            </h3>
            <div className="flex flex-col gap-3 h-full">
              <a href="https://mempool.space/" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between hover:border-blue-400 hover:shadow-md transition-all group cursor-pointer">
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1 group-hover:text-blue-500">Bloco Atual</span>
                  <div className="text-3xl font-bold text-slate-800 font-mono">{loading ? "..." : data?.blockHeight.toLocaleString()}</div>
                </div>
                <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                  <Box className="w-6 h-6" />
                </div>
              </a>

              <a href="https://mempool.space/" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between hover:border-blue-400 hover:shadow-md transition-all group cursor-pointer">
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1 group-hover:text-blue-500">Último Bloco há</span>
                  <div className="text-xl font-bold text-slate-800 font-mono">{loading ? "..." : timeSinceBlock}</div>
                </div>
                <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                  <Clock className="w-5 h-5" />
                </div>
              </a>

              <a href="https://mempool.space/" target="_blank" rel="noopener noreferrer" className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between hover:border-blue-400 hover:shadow-md transition-all group cursor-pointer">
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1 group-hover:text-blue-500">Taxa Média</span>
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-bitcoin-orange font-mono leading-none">{loading ? "..." : `${data?.fees} sat/vB`}</span>
                    <span className="text-xs text-gray-400 mt-1 font-medium">
                      ~{loading ? "..." : calculateTxCostUSD(data?.fees || 0, data?.usd || 0)} (Tx Padrão)
                    </span>
                  </div>
                </div>
                <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                  <Zap className="w-5 h-5" />
                </div>
              </a>

              {/* HALVING COUNTDOWN WIDGET */}
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between relative">
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider block mb-1">Próximo Halving</span>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-slate-800 font-mono leading-none">
                      {loading ? "..." : data?.blocksToHalving.toLocaleString()} <span className="text-xs text-gray-400 font-sans">blocos</span>
                    </span>
                    <span className="text-xs text-bitcoin-orange mt-1 font-bold">
                      ~{loading ? "..." : data?.halvingDate}
                    </span>
                  </div>
                </div>
                <div className="h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                  <Hourglass className="w-6 h-6" />
                </div>
                <span className="absolute bottom-1 right-3 text-[9px] text-gray-300">Fonte: Clark Moody (Calc)</span>
              </div>
              
              {/* LEAD CAPTURE CARD - Vertically Extended */}
              <LeadCaptureCard />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
