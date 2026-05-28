import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Info, Sparkles, ShoppingBag, Landmark, X, ShieldCheck } from 'lucide-react';
import { CAR_COLORS, WHEEL_OPTIONS, INTERIOR_OPTIONS, TECH_PACKAGES } from '../data';
import { CarColor, WheelOption, TechPackage } from '../types';

interface ConfiguratorProps {
  heroImage: string;
  selectedColor: CarColor;
  setSelectedColor: (c: CarColor) => void;
  selectedWheels: WheelOption;
  setSelectedWheels: (w: WheelOption) => void;
  selectedInterior: typeof INTERIOR_OPTIONS[0];
  setSelectedInterior: (i: typeof INTERIOR_OPTIONS[0]) => void;
  selectedTech: TechPackage;
  setSelectedTech: (t: TechPackage) => void;
  totalPrice: number;
}

export default function Configurator({
  heroImage,
  selectedColor,
  setSelectedColor,
  selectedWheels,
  setSelectedWheels,
  selectedInterior,
  setSelectedInterior,
  selectedTech,
  setSelectedTech,
  totalPrice,
}: ConfiguratorProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <section id="configurador" className="py-24 bg-zinc-900/60 relative border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-amber-500 bg-amber-950/60 px-4 py-1.5 rounded-full border border-amber-900/40 inline-block mb-4">
            Estúdio de Configuração
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-sans text-zinc-100 tracking-tight uppercase">
            Configure seu Aether GT<span className="text-amber-500">.</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-serif italic text-lg max-w-xl mx-auto">
            Customize cada detalhe sob medida de sua visão estética e observe seu investimento atualizar em tempo real.
          </p>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Car Visual Preview (Sticky) */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="bg-zinc-950 rounded-xl p-8 border border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col items-center">
              {/* Subtle light effect on visual */}
              <div className="absolute top-0 inset-x-0 h-40 bg-radial from-amber-500/5 via-transparent to-transparent pointer-events-none" />

              {/* Angle tag */}
              <div className="absolute top-4 left-4 bg-zinc-900/80 backdrop-blur border border-zinc-800 text-[10px] font-mono text-amber-500 uppercase tracking-wider px-3 py-1">
                Previsão Virtual de Pintura
              </div>

              {/* Color indicator tag */}
              <div className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur border border-zinc-800 text-xs font-sans text-zinc-300 font-medium px-4 py-1">
                {selectedColor.name}
              </div>

              {/* The Dynamic Image */}
              <div className="w-full max-w-lg my-12 relative z-10 select-none">
                <motion.img
                  key={selectedColor.id}
                  initial={{ opacity: 0.6, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  src={heroImage}
                  alt={`Aether GT em cor ${selectedColor.name}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-auto object-contain transition-all duration-500 rounded-lg drop-shadow-[0_25px_25px_rgba(0,0,0,0.85)] ${selectedColor.imageFilter}`}
                />
                
                {/* Visual wheels decorator under shadows */}
                <div className="absolute bottom-1 right-24 w-12 h-12 rounded-full border border-zinc-800/20 shadow-lg pointer-events-none" />
              </div>

              {/* Horizontal shadow simulation */}
              <div className="w-5/6 h-5 bg-zinc-950 blur-md rounded-full -mt-8 mb-4 opacity-75 relative z-0" />

              {/* Mini Quick Specs bar */}
              <div className="w-full grid grid-cols-3 gap-2 bg-zinc-900/50 backdrop-blur rounded-none p-4 border border-zinc-800 text-center relative z-10">
                <div>
                  <div className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider">Aceleração</div>
                  <div className="text-sm font-bold text-zinc-200">2.4s (0-100)</div>
                </div>
                <div className="border-x border-zinc-800/60">
                  <div className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider">Tração</div>
                  <div className="text-sm font-bold text-zinc-200">Dual Motor</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider">Roda Atual</div>
                  <div className="text-sm font-bold text-amber-500 truncate px-1">
                    {selectedWheels.name.split(' ')[0]}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Option selectors */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Paint Selector */}
            <div className="bg-zinc-900/45 rounded-xl p-6 border border-zinc-800 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-200 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500" />
                1. Pintura Externa
              </h3>
              <div className="grid grid-cols-4 gap-3 mb-4">
                {CAR_COLORS.map((color) => (
                  <button
                    key={color.id}
                    id={`btn-color-${color.id}`}
                    onClick={() => setSelectedColor(color)}
                    className={`h-12 rounded-none flex items-center justify-center transition-all relative border ${
                      selectedColor.id === color.id
                        ? 'border-amber-500 scale-102 ring-2 ring-amber-950'
                        : 'border-zinc-800 hover:border-zinc-750 bg-zinc-950/40 hover:scale-102'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor.id === color.id && (
                      <span className="bg-zinc-950/90 rounded-full p-1 text-amber-500 border border-amber-900/40">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <div className="flex justify-between items-center text-xs text-zinc-400 bg-zinc-950/40 p-3 border border-zinc-850 font-mono">
                <span>Diferencial:</span>
                <span className={selectedColor.price > 0 ? "text-amber-500" : "text-emerald-400"}>
                  {selectedColor.price === 0 ? 'Incluso no preço base' : `+ ${formatPrice(selectedColor.price)}`}
                </span>
              </div>
            </div>

            {/* Wheels Selector */}
            <div className="bg-zinc-900/45 rounded-xl p-6 border border-zinc-800 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-200 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500" />
                2. Rodas Esportivas
              </h3>
              <div className="space-y-3">
                {WHEEL_OPTIONS.map((wheel) => (
                  <div
                    key={wheel.id}
                    id={`btn-wheel-${wheel.id}`}
                    onClick={() => setSelectedWheels(wheel)}
                    className={`p-4 rounded-none border cursor-pointer transition-all ${
                      selectedWheels.id === wheel.id
                        ? 'border-amber-500 bg-amber-950/10'
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/40'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div className="font-bold text-sm text-zinc-200">{wheel.name}</div>
                      <div className="text-xs font-mono text-zinc-300">
                        {wheel.price === 0 ? 'Incluso' : `+ ${formatPrice(wheel.price)}`}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">{wheel.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interior Space Selector */}
            <div className="bg-zinc-900/45 rounded-xl p-6 border border-zinc-800 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-200 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500" />
                3. Design da Cabine (Interior)
              </h3>
              <div className="space-y-3">
                {INTERIOR_OPTIONS.map((interior) => (
                  <div
                    key={interior.id}
                    id={`btn-interior-${interior.id}`}
                    onClick={() => setSelectedInterior(interior)}
                    className={`p-4 rounded-none border cursor-pointer transition-all ${
                      selectedInterior.id === interior.id
                        ? 'border-amber-500 bg-amber-950/10'
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/40'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div className="font-bold text-sm text-zinc-200">{interior.name}</div>
                      <div className="text-xs font-mono text-zinc-300">
                        {interior.price === 0 ? 'Incluso' : `+ ${formatPrice(interior.price)}`}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">{interior.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech packages (Aether Pilot) Selector */}
            <div className="bg-zinc-900/45 rounded-xl p-6 border border-zinc-800 shadow-xl">
              <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-200 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500" />
                4. Assistentes de Direção
              </h3>
              <div className="space-y-3">
                {TECH_PACKAGES.map((pack) => (
                  <div
                    key={pack.id}
                    id={`btn-tech-${pack.id}`}
                    onClick={() => setSelectedTech(pack)}
                    className={`p-4 rounded-none border cursor-pointer transition-all ${
                      selectedTech.id === pack.id
                        ? 'border-amber-500 bg-amber-950/10'
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/40'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <div className="font-bold text-sm text-zinc-200">{pack.name}</div>
                      <div className="text-xs font-mono text-zinc-300">
                        {pack.price === 0 ? 'Incluso' : `+ ${formatPrice(pack.price)}`}
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 mb-2 font-sans">{pack.description}</p>
                    
                    {/* Bullet features for selected */}
                    {selectedTech.id === pack.id && (
                      <ul className="text-[11px] text-zinc-450 space-y-1.5 pt-2 border-t border-zinc-800/60 font-sans">
                        {pack.features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* PERSISTENT COST SUMMARY FOOTER */}
            <div className="bg-zinc-950 rounded-xl p-8 border border-zinc-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="text-[10px] uppercase font-mono text-zinc-500 mb-2 tracking-widest">Investimento Estimado</div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-serif font-light italic text-white">{formatPrice(totalPrice)}</span>
                <span className="text-zinc-500 text-xs font-sans">à vista (ou financiado)</span>
              </div>
              <p className="text-xs text-zinc-400 mb-6 leading-relaxed font-sans">
                Este valor inclui taxas alfandegárias de importação integradas e instalação do carregador Wallbox na sua residência.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href="#agendar"
                  className="px-4 py-3 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-bold text-xs uppercase tracking-widest text-center transition-all bg-zinc-900/60 hover:bg-zinc-900 flex items-center justify-center gap-1.5"
                >
                  <Landmark className="w-3.5 h-3.5" />
                  Agendar Visita
                </a>
                <button
                  id="checkout-reservation-btn"
                  onClick={() => setShowSuccess(true)}
                  className="group relative px-4 py-3 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black uppercase text-xs tracking-[0.15em] transition-all flex items-center justify-center gap-1.5 overflow-hidden"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Reservar Pedido
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Elegant Native Success Modal replacing iframe-constrained window.alert */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md p-8 bg-zinc-900 border border-amber-500/40 text-center shadow-2xl rounded-none"
            >
              <button 
                onClick={() => setShowSuccess(false)}
                className="absolute top-4 right-4 p-1.5 text-zinc-500 hover:text-zinc-200 transition-colors"
                title="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-14 h-14 mx-auto rounded-full bg-amber-950 border border-amber-500/40 flex items-center justify-center text-amber-500 mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>

              <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold mb-1 block">Status: Confirmado</span>
              <h4 className="text-2xl font-black uppercase tracking-tight text-white mb-3">Configuração Salva</h4>
              
              <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-sans">
                Parabéns! Sua configuração premium do <strong className="text-zinc-200">Aether GT em {selectedColor.name}</strong> no valor de <strong className="text-white font-mono">{formatPrice(totalPrice)}</strong> foi registrada com sucesso.
              </p>
              
              <div className="bg-zinc-950 p-4 border border-zinc-800 text-left text-xs space-y-1.5 mb-6 text-zinc-400">
                <div className="flex justify-between"><span className="uppercase font-mono text-[9px] text-zinc-500">Pintura:</span> <span className="font-medium text-zinc-300">{selectedColor.name}</span></div>
                <div className="flex justify-between"><span className="uppercase font-mono text-[9px] text-zinc-500">Rodas:</span> <span className="font-medium text-zinc-300">{selectedWheels.name}</span></div>
                <div className="flex justify-between"><span className="uppercase font-mono text-[9px] text-zinc-500">Interior:</span> <span className="font-medium text-zinc-300">{selectedInterior.name}</span></div>
                <div className="flex justify-between border-t border-zinc-900 pt-1.5 mt-1.5"><span className="uppercase font-mono text-[9px] text-zinc-500">Total:</span> <span className="font-bold text-amber-500 font-mono">{formatPrice(totalPrice)}</span></div>
              </div>

              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-4 bg-amber-500 hover:bg-white text-zinc-950 font-bold uppercase text-xs tracking-widest transition-colors"
              >
                Prosseguir
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
