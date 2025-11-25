import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Zap, Droplets, Mail } from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: 'donation' | 'contact'; // Added mode prop
  title?: string;
  message?: string;
}

export const DonationModal: React.FC<DonationModalProps> = ({ 
  isOpen, 
  onClose, 
  mode = 'donation',
  title, 
  message
}) => {
  const [copied, setCopied] = useState(false);

  // Defaults based on mode
  const activeTitle = title || (mode === 'donation' ? "Value for Value" : "Fale Conosco");
  const activeMessage = message || (mode === 'donation' 
    ? "Se este conteúdo gerou valor para você, considere retribuir valor." 
    : "Deseja falar diretamente com nossa equipe? Seja para sugerir um novo card, parceria ou tirar dúvidas, envie um e-mail para o endereço abaixo.");

  const lightningAddress = "shrillaunt649@walletofsatoshi.com";
  const liquidAddress = "VJLJmXEXm2TThwG2ZUkfmWaXaDHR7AhtwGFcswTWtvPLfniQWsGWsyJRVWABg4aLTssXidwqrixCrDdS"; // Updated
  const emailAddress = "tudo.sobre.bitcoin.21@gmail.com";

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm transition-opacity animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full relative overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100">
        {/* Header with Gradient */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-800 p-8 text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors bg-slate-800/50 p-1 rounded-full hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-bitcoin-orange shadow-lg shadow-bitcoin-orange/20">
            {mode === 'donation' ? (
               <Zap className="w-8 h-8 text-bitcoin-orange fill-current" />
            ) : (
               <Mail className="w-8 h-8 text-bitcoin-orange" />
            )}
          </div>
          
          <h3 className="text-2xl font-bold text-white tracking-tight">{activeTitle}</h3>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed max-w-xs mx-auto">{activeMessage}</p>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {mode === 'donation' ? (
            <>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-orange-100 rounded text-bitcoin-orange"><Zap className="w-3 h-3 fill-current" /></div>
                  <p className="text-slate-700 font-bold text-xs uppercase tracking-wider">Lightning Address</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-gray-200 group hover:border-bitcoin-orange/50 transition-colors">
                  <code className="flex-grow text-xs sm:text-sm text-slate-600 font-mono truncate select-all">
                    {lightningAddress}
                  </code>
                  <button
                    onClick={() => handleCopy(lightningAddress)}
                    className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-bitcoin-orange transition-all"
                    title="Copiar"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-blue-100 rounded text-blue-500"><Droplets className="w-3 h-3 fill-current" /></div>
                  <p className="text-slate-700 font-bold text-xs uppercase tracking-wider">Liquid Network</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-gray-200 group hover:border-blue-400/50 transition-colors">
                   <code className="flex-grow text-xs sm:text-sm text-slate-600 font-mono truncate select-all">
                    {liquidAddress}
                  </code>
                  <button
                    onClick={() => handleCopy(liquidAddress)}
                    className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-blue-500 transition-all"
                    title="Copiar"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
             /* Contact Mode */
             <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-slate-100 rounded text-slate-600"><Mail className="w-3 h-3" /></div>
                  <p className="text-slate-700 font-bold text-xs uppercase tracking-wider">E-mail</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-gray-200 group hover:border-slate-400 transition-colors">
                  <code className="flex-grow text-sm text-slate-700 font-medium select-all">
                    {emailAddress}
                  </code>
                  <button
                    onClick={() => handleCopy(emailAddress)}
                    className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-slate-400 hover:text-slate-900 transition-all"
                    title="Copiar E-mail"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
             </div>
          )}
          
          {copied && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 animate-in slide-in-from-bottom-2 fade-in">
              <Check className="w-3 h-3" /> Copiado!
            </div>
          )}

          {mode === 'donation' && (
            <div className="text-center pt-2">
               <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-bitcoin-orange text-[10px] font-bold uppercase tracking-widest">Obrigado pelo apoio</span>
            </div>
          )}
        </div>
        
        {/* Decorative bottom bar */}
        <div className="h-1.5 bg-gradient-to-r from-slate-800 via-bitcoin-orange to-slate-800"></div>
      </div>
    </div>
  );
};