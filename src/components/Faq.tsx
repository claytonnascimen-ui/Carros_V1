import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQS } from '../data';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-amber-500 bg-amber-950/60 px-4 py-1.5 rounded-full border border-amber-900/40 inline-block mb-4">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-sans text-zinc-100 tracking-tight uppercase">
            Perguntas & Respostas<span className="text-amber-500">.</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-serif italic text-lg max-w-2xl mx-auto">
            Tudo o que você precisa saber sobre a transição para a mobilidade elétrica Aether.
          </p>
        </div>

        {/* Faq Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="bg-zinc-900/45 border border-zinc-900 rounded-none overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  id={`faq-btn-${idx}`}
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 hover:bg-zinc-900/50 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <HelpCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                    <span className="text-sm font-bold uppercase tracking-widest text-zinc-200 font-sans leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-amber-500' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-zinc-900 font-serif italic">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support CTAs */}
        <div className="mt-14 p-8 bg-zinc-900/20 border border-zinc-900 rounded-none text-center space-y-4">
          <p className="text-xs text-zinc-400 font-serif italic text-sm">Ainda possui dúvidas específicas sobre cotas de importação, documentação cadastral ou blindagens adicionais?</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <a 
              href="https://wa.me/5511999999999" 
              target="_blank" 
              rel="noreferrer"
              className="px-6 py-3 bg-zinc-900 hover:bg-white hover:text-zinc-900 border border-zinc-800 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Falar Via WhatsApp
            </a>
            <a 
              href="#agendar" 
              className="group relative px-6 py-3 bg-amber-500 hover:bg-white text-zinc-950 font-black text-xs tracking-widest uppercase transition-colors flex items-center justify-center gap-2"
            >
              Chamar Executivo de Contas
              <div className="absolute -top-1 -right-1 w-full h-full border border-zinc-200 -z-10 group-hover:top-0 group-hover:right-0 transition-all"></div>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
