import { motion } from 'motion/react';
import { Zap, Gauge, BatteryCharging, ShieldAlert, Award, Compass } from 'lucide-react';
import { AETHER_SPECS } from '../data';

export default function Specs() {
  const specsList = [
    {
      id: 'accel',
      label: 'Aceleração (0-100 km/h)',
      value: AETHER_SPECS.acceleration,
      icon: Gauge,
      color: 'from-amber-400 to-amber-600',
      desc: 'Mais rápido do que a maioria dos supercarros a combustão mundial.',
    },
    {
      id: 'speed',
      label: 'Velocidade Máxima',
      value: AETHER_SPECS.topSpeed,
      icon: Zap,
      color: 'from-amber-500 to-amber-700',
      desc: 'Limitada eletronicamente para manter excelente estabilidade térmica.',
    },
    {
      id: 'range',
      label: 'Autonomia (WLTP)',
      value: AETHER_SPECS.range,
      icon: Compass,
      color: 'from-amber-400 to-amber-600',
      desc: 'Viagens de longa distância sem ansiedade ou paradas constantes.',
    },
    {
      id: 'power',
      label: 'Potência Total',
      value: AETHER_SPECS.power,
      icon: Award,
      color: 'from-zinc-700 to-zinc-900',
      desc: 'Tração integral inteligente Dual Motor AWD de resposta instantânea.',
    },
    {
      id: 'recharge',
      label: 'Recarga Supercharger',
      value: AETHER_SPECS.chargingTime,
      icon: BatteryCharging,
      color: 'from-amber-500 to-amber-600',
      desc: 'Carga de 10% a 80% em pontos de carregamento ultrarápido.',
    },
    {
      id: 'battery',
      label: 'Capacidade Total',
      value: AETHER_SPECS.battery,
      icon: ShieldAlert,
      color: 'from-zinc-600 to-zinc-850',
      desc: 'Baterias de estado sólido refrigeradas ativamente com tecnologia líquida.',
    }
  ];

  return (
    <section id="especificacoes" className="py-24 bg-zinc-950 border-t border-zinc-900 relative overflow-hidden">
      {/* Background ambient circular glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-950/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-mono tracking-[0.4em] text-amber-500 bg-amber-950/60 px-4 py-1.5 rounded-full border border-amber-900/40 inline-block mb-4"
          >
            Ficha Técnica de Elite
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black font-sans text-zinc-100 tracking-tight"
          >
            Engenharia que desafia limites<span className="text-amber-500">.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-zinc-400 font-serif italic text-lg leading-relaxed max-w-2xl mx-auto"
          >
            A sinergia perfeita entre software avançado de motorização dupla e aerodinâmica ativa, 
            gerando um torque imediato impecável e segurança sem precedentes.
          </motion.p>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specsList.map((spec, idx) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.id}
                id={`spec-card-${spec.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="bg-zinc-900/40 backdrop-blur-md rounded-xl p-8 border border-zinc-900 hover:border-amber-500/40 transition-all group pointer-events-auto"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-md bg-zinc-800/80 text-zinc-100 border border-zinc-700/30 group-hover:bg-gradient-to-br ${spec.color} transition-all duration-305 group-hover:scale-110`}>
                    <Icon className="w-5 h-5 group-hover:text-zinc-950 transition-colors" />
                  </div>
                  <span className="font-serif text-4xl font-light italic tracking-tight text-white select-none">
                    {spec.value}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-zinc-200 uppercase tracking-widest mb-2 font-sans">{spec.label}</h3>
                <p className="text-zinc-400 text-xs leading-relaxed font-sans">{spec.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Interactive comparison footer card they loved */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 border border-zinc-900 rounded-none p-10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-amber-950 border border-amber-900/40 flex items-center justify-center text-amber-500 flex-shrink-0 animate-pulse">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold font-sans text-zinc-100 uppercase tracking-wider">Pronto para a transição?</h4>
              <p className="text-zinc-400 text-sm italic font-serif">O Aether GT substitui custos comuns por pura emoção desde a primeira volta.</p>
            </div>
          </div>
          <a 
            href="#configurador" 
            className="group relative w-full md:w-auto px-10 py-5 bg-amber-500 text-zinc-950 font-black uppercase text-xs tracking-[0.2em] hover:bg-white transition-colors text-center"
          >
            Personalizar Meu Modelo
            <div className="absolute -top-1.5 -right-1.5 w-full h-full border border-zinc-100 -z-10 group-hover:top-0 group-hover:right-0 transition-all"></div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
