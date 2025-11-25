import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* 
        1. INSERÇÃO DO ÍCONE: 
        Utilizando o arquivo "so logo fundo removido.png" conforme solicitado.
        Tamanho fixado em 35px x 35px.
        Object-contain garante que a proporção da imagem se mantenha.
      */}
      <img 
        src="so logo fundo removido.png" 
        alt="TSBit Icon" 
        className="w-[35px] h-[35px] object-contain block"
      />
      
      {/* Texto do Logo alinhado verticalmente */}
      <div className="flex flex-col justify-center">
        <span className="font-bold text-slate-800 text-xl tracking-tight leading-none">TSBit</span>
        <span className="text-[0.65rem] uppercase tracking-widest text-slate-500 font-semibold mt-0.5">TUDO SOBRE BITCOIN</span>
      </div>
    </div>
  );
};