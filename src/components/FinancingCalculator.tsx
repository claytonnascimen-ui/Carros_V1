import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, ShieldAlert, Sparkles, Send, Check } from 'lucide-react';

interface FinancingCalculatorProps {
  totalPrice: number;
}

export default function FinancingCalculator({ totalPrice }: FinancingCalculatorProps) {
  // Financing variables
  const [downpaymentPct, setDownpaymentPct] = useState(30); // 30% default downpayment
  const [installments, setInstallments] = useState(48); // 48x default term
  const [includeMaintenance, setIncludeMaintenance] = useState(false);
  const [includeInsurance, setIncludeInsurance] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  // Auto-calculated fields
  const [downpaymentAmount, setDownpaymentAmount] = useState(0);
  const [financedAmount, setFinancedAmount] = useState(0);
  const [monthlyInstallment, setMonthlyInstallment] = useState(0);

  const interestRate = 0.0089; // 0.89% tax per month (subsidized electric vehicle rate)

  // Recalculate financing details when input state updates
  useEffect(() => {
    const downAmount = totalPrice * (downpaymentPct / 100);
    const finAmount = totalPrice - downAmount;
    setDownpaymentAmount(downAmount);
    setFinancedAmount(finAmount);

    if (finAmount <= 0) {
      setMonthlyInstallment(0);
      return;
    }

    // Standard Amortization formula (Price table)
    // PMT = PV * [i * (1 + i)^n] / [(1 + i)^n - 1]
    const pmt = finAmount * (interestRate * Math.pow(1 + interestRate, installments)) / (Math.pow(1 + interestRate, installments) - 1);
    
    // Auxiliary options
    const maintenanceFee = includeMaintenance ? 290 : 0;
    const insuranceFee = includeInsurance ? (totalPrice * 0.035) / 12 : 0; // 3.5% of total value yearly divided by 12 months

    setMonthlyInstallment(pmt + maintenanceFee + insuranceFee);
  }, [totalPrice, downpaymentPct, installments, includeMaintenance, includeInsurance]);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const handleSimulateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) {
      alert('Por favor, preencha seu nome e contato para submeter a análise.');
      return;
    }
    setShowSuccess(true);
  };

  return (
    <section id="financiamento" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-amber-955/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-amber-500 bg-amber-950/60 px-4 py-1.5 rounded-full border border-amber-900/40 inline-block mb-4">
            Simulador de Crédito Direto
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-sans text-zinc-100 tracking-tight uppercase">
            Planos de Financiamento Exclusivos<span className="text-amber-500">.</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-serif italic text-lg max-w-2xl mx-auto">
            Aproveite a taxa exclusiva subsidiada de <strong className="text-amber-500">0,89% a.m.</strong> exclusiva para veículos elétricos Aether com aprovação acelerada por IA.
          </p>
        </div>

        {/* Calculator layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          
          {/* Controls form */}
          <div className="bg-zinc-900/40 rounded-xl p-8 border border-zinc-900 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-sm uppercase tracking-widest font-bold text-zinc-200 mb-6 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-amber-500" />
                Ajuste os parâmetros do seu plano
              </h3>

              {/* Downpayment Slider */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-400">Valor de Entrada ({downpaymentPct}%)</span>
                  <span className="font-mono text-zinc-200 font-semibold">{formatPrice(downpaymentAmount)}</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="5"
                  value={downpaymentPct}
                  onChange={(e) => setDownpaymentPct(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-805 rounded-none appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[10px] text-zinc-550 font-mono">
                  <span>Mínimo (10%)</span>
                  <span>Máximo (80%)</span>
                </div>
              </div>

              {/* Installments selector */}
              <div className="space-y-3">
                <span className="text-zinc-400 text-xs block">Prazo de Parcelamento</span>
                <div className="grid grid-cols-5 gap-2">
                  {[12, 24, 36, 48, 60].map((months) => (
                    <button
                      key={months}
                      id={`btn-term-${months}`}
                      type="button"
                      onClick={() => setInstallments(months)}
                      className={`py-3 rounded-none border text-sm font-mono transition-all ${
                        installments === months
                          ? 'border-amber-500 bg-amber-950/20 text-amber-500 font-bold'
                          : 'border-zinc-800 hover:border-zinc-700 text-zinc-400 bg-zinc-950/30'
                      }`}
                    >
                      {months}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Addons Section */}
              <div className="border-t border-zinc-850/80 pt-6 space-y-4">
                <span className="text-zinc-300 font-bold text-xs uppercase tracking-wider block">Opcionais configuráveis</span>
                
                {/* Addon 1 */}
                <label className="flex items-center gap-3.5 p-4 rounded-none border border-zinc-850 hover:border-zinc-800 bg-zinc-950/20 cursor-pointer select-none transition-all">
                  <input
                    type="checkbox"
                    checked={includeMaintenance}
                    onChange={(e) => setIncludeMaintenance(e.target.checked)}
                    className="w-4.5 h-4.5 border-zinc-800 text-amber-500 focus:ring-amber-500 focus:ring-offset-zinc-900 bg-zinc-900"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-bold text-zinc-200">
                      <span>Plano de Revisão Aether Care</span>
                      <span className="font-mono text-amber-500">+ R$ 290 /mês</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-0.5 leading-normal">Garante manutenção corretiva/preventiva, troca de fluidos/pastilhas por 4 anos.</p>
                  </div>
                </label>

                {/* Addon 2 */}
                <label className="flex items-center gap-3.5 p-4 rounded-none border border-zinc-850 hover:border-zinc-800 bg-zinc-950/20 cursor-pointer select-none transition-all">
                  <input
                    type="checkbox"
                    checked={includeInsurance}
                    onChange={(e) => setIncludeInsurance(e.target.checked)}
                    className="w-4.5 h-4.5 border-zinc-800 text-amber-500 focus:ring-amber-500 focus:ring-offset-zinc-900 bg-zinc-900"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between text-xs font-bold text-zinc-200">
                      <span>Seguro Blindagem Coaxial</span>
                      <span className="font-mono text-amber-500">+ R$ {Math.round((totalPrice * 0.035) / 12)} /mês</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-0.5 leading-normal">Seguro com blindagem contra sinistros, danos materiais completíssimos.</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Note info */}
            <div className="mt-8 flex gap-2.5 items-start p-4 bg-amber-950/10 border border-amber-900/30 rounded-none">
              <ShieldAlert className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-zinc-400 leading-relaxed">
                Sujeito a análise cadastral fiduciária acelerada pelo consórcio credenciado. Juros reduzidos em compromisso ecológico global.
              </p>
            </div>
          </div>

          {/* Report dashboard */}
          <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 rounded-xl p-8 border border-zinc-900 flex flex-col justify-between hover:shadow-amber-950/5 hover:shadow-2xl transition-all">
            <div className="space-y-6">
              <div>
                <h4 className="text-zinc-500 text-[10px] font-mono uppercase tracking-[0.3em] mb-1">Demonstrativo de Custos</h4>
                <h3 className="text-lg font-bold text-zinc-100 uppercase tracking-wider font-sans">Simulação de Parcelas</h3>
              </div>

              {/* Specs block breakdown */}
              <div className="bg-zinc-950/80 rounded-none p-6 border border-zinc-900 space-y-4">
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-mono">Preço Configurado</span>
                  <span className="font-mono text-zinc-300">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-mono">Financiamento CDC</span>
                  <span className="font-mono text-zinc-300">{formatPrice(financedAmount)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-mono">Juros Promocional</span>
                  <span className="font-mono text-amber-500 text-xs font-bold">0,89% a.m. (Fixa)</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-zinc-500 uppercase tracking-widest text-[9px] font-mono">Nº de Parcelas</span>
                  <span className="font-mono text-zinc-300">{installments} vezes</span>
                </div>

                <div className="border-t border-zinc-850/80 my-4 pt-4 flex justify-between items-baseline">
                  <span className="text-xs uppercase tracking-widest font-bold text-zinc-200 font-sans">Parcela Mensal</span>
                  <div className="text-right">
                    <span className="text-3xl font-serif font-light italic text-white">{formatPrice(monthlyInstallment)}</span>
                    <span className="text-[10px] text-zinc-500 block mt-1 font-serif">fixas reajustáveis com Wallbox.</span>
                  </div>
                </div>
              </div>

              {/* Compact client form inside the card */}
              {!showSuccess ? (
                <form onSubmit={handleSimulateSubmit} className="space-y-4 pt-2">
                  <span className="text-xs uppercase tracking-widest font-bold text-zinc-350 block">Envie sua proposta para análise rápida</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Nome Completo"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full px-4 py-3 bg-zinc-950/80 border border-zinc-900 focus:border-amber-500 rounded-none text-xs text-zinc-350 placeholder-zinc-600 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        required
                        placeholder="WhatsApp com DDD"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-zinc-950/80 border border-zinc-900 focus:border-amber-500 rounded-none text-xs text-zinc-350 placeholder-zinc-600 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      id="submit-financing-proposal-btn"
                      type="submit"
                      className="group relative w-full py-4 bg-amber-500 hover:bg-white text-zinc-950 font-black uppercase text-xs tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Submeter Análise de Crédito
                      <div className="absolute -top-1.5 -right-1.5 w-full h-full border border-zinc-100 -z-10 group-hover:top-0 group-hover:right-0 transition-all"></div>
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-amber-950/20 border border-amber-500/30 p-6 rounded-none text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-amber-950 text-amber-500 border border-amber-800/40 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-zinc-100 uppercase tracking-wider">Proposta de Crédito Recebida!</h5>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-sans">
                      Olá <strong>{clientName}</strong>, nossos analistas iniciaram a análise da sua simulação com entrada de <strong>{formatPrice(downpaymentAmount)}</strong> + <strong>{installments}x</strong> de <strong>{formatPrice(monthlyInstallment)}</strong>.
                    </p>
                    <p className="text-xs text-amber-500 mt-2.5 font-mono">Análise de crédito finalizada em instantes no WhatsApp!</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSuccess(false);
                      setClientName('');
                      setClientPhone('');
                    }}
                    className="text-xs text-zinc-400 hover:text-white underline font-medium"
                  >
                    Fazer outra simulação
                  </button>
                </motion.div>
              )}
            </div>

            <div className="text-center text-[10px] text-zinc-600 font-mono mt-8 border-t border-zinc-900 pt-4">
              Aether Financeira S.A. | CNPJ: 12.345.678/0001-90
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
