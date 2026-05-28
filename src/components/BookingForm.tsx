import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, Sparkles, User, Check, Trash2, ShieldCheck } from 'lucide-react';
import { TEST_DRIVE_LOCATIONS } from '../data';
import { TestDriveBooking } from '../types';

export default function BookingForm() {
  const [bookings, setBookings] = useState<TestDriveBooking[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState(TEST_DRIVE_LOCATIONS[0]);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00');
  const [success, setSuccess] = useState(false);

  // Load existing local bookings on component mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('aether_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (err) {
      console.error('Failed to load local bookings:', err);
    }
  }, []);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !email || !phone || !date || !time) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    const newBooking: TestDriveBooking = {
      id: `booking-${Date.now()}`,
      name,
      email,
      phone,
      date,
      time,
      location,
      model: 'Aether GT Concept',
      status: 'Confirmado',
      createdAt: new Date().toLocaleDateString('pt-BR'),
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem('aether_bookings', JSON.stringify(updatedBookings));

    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setTime('10:00');
    setSuccess(true);

    // Auto close success alert after 5s
    setTimeout(() => {
      setSuccess(false);
    }, 5500);
  };

  const handleCancelBooking = (id: string) => {
    if (confirm('Tem certeza de que deseja cancelar este agendamento de test-drive?')) {
      const updated = bookings.filter((b) => b.id !== id);
      setBookings(updated);
      localStorage.setItem('aether_bookings', JSON.stringify(updated));
    }
  };

  return (
    <section id="agendar" className="py-24 bg-zinc-900/40 border-t border-zinc-900 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-amber-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-amber-500 bg-amber-950/60 px-4 py-1.5 rounded-full border border-amber-900/40 inline-block mb-4">
            Test Drive VIP
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-sans text-zinc-100 tracking-tight uppercase">
            Sinta o futuro da direção esportiva<span className="text-amber-500">.</span>
          </h2>
          <p className="mt-4 text-zinc-400 font-serif italic text-lg max-w-2xl mx-auto">
            Agende uma experiência de condução exclusiva de 45 minutos com concierge dedicado. Sem compromissos, com pura emoção.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Booking Form */}
          <div className="lg:col-span-7 bg-zinc-950 rounded-xl p-8 border border-zinc-900 shadow-2xl">
            <h3 className="text-base uppercase tracking-widest font-bold text-zinc-200 mb-6 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-500" />
              Solicite seu agendamento
            </h3>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Nome */}
                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-medium block">Nome Completo</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Alexandre Silva"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-amber-500 rounded-none text-xs text-zinc-350 placeholder-zinc-650 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Telefone */}
                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-medium block">Telefone / WhatsApp</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: (11) 99999-9999"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-amber-500 rounded-none text-xs text-zinc-350 placeholder-zinc-650 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-medium block">E-mail Corporativo ou Pessoal</label>
                <input
                  type="email"
                  required
                  placeholder="Ex: alexandre@empresa.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-amber-500 rounded-none text-xs text-zinc-350 placeholder-zinc-650 outline-none transition-all"
                />
              </div>

              {/* Location Select */}
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-medium block">Showroom Mais Próximo</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-amber-500 rounded-none text-xs text-zinc-350 outline-none appearance-none transition-all cursor-pointer"
                  >
                    {TEST_DRIVE_LOCATIONS.map((loc, idx) => (
                      <option key={idx} value={loc} className="bg-zinc-950 text-zinc-450">
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Data */}
                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-medium block">Data da Sessão</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-amber-500 rounded-none text-xs text-zinc-350 outline-none transition-all cursor-pointer"
                  />
                </div>

                {/* Hora */}
                <div className="space-y-1.5">
                  <label className="text-xs text-zinc-400 font-medium block">Horário Estimado</label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-zinc-900/60 border border-zinc-800 focus:border-amber-500 rounded-none text-xs text-zinc-350 outline-none appearance-none transition-all cursor-pointer"
                    >
                      <option value="09:00" className="bg-zinc-950 text-zinc-400">09:00 (Manhã)</option>
                      <option value="11:00" className="bg-zinc-950 text-zinc-400">11:00 (Manhã)</option>
                      <option value="13:30" className="bg-zinc-950 text-zinc-400">13:30 (Tarde)</option>
                      <option value="15:00" className="bg-zinc-950 text-zinc-400">15:00 (Tarde)</option>
                      <option value="17:00" className="bg-zinc-950 text-zinc-400">17:00 (Fim de Tarde)</option>
                      <option value="19:00" className="bg-zinc-950 text-zinc-400">19:00 (Noite)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit Button with artistic style */}
              <div className="pt-4">
                <button
                  id="submit-booking-request-btn"
                  type="submit"
                  className="group relative w-full py-4 bg-amber-500 hover:bg-white text-zinc-950 font-black uppercase text-xs tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Clock className="w-4 h-4" />
                  Confirmar Agendamento Exclusivo
                  <div className="absolute -top-1.5 -right-1.5 w-full h-full border border-zinc-100 -z-10 group-hover:top-0 group-hover:right-0 transition-all"></div>
                </button>
              </div>
            </form>

            <div className="mt-8 flex gap-2 items-center text-[10px] text-zinc-500 justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500/80" />
              <span>Garantido 100% de sigilo sob a Lei Geral de Proteção de Dados (LGPD).</span>
            </div>
          </div>

          {/* RIGHT: Active Bookings Listing */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Visual Teaser */}
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-xl p-8 border border-zinc-900 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
              <h4 className="text-zinc-200 font-sans text-xs uppercase tracking-widest font-black mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Diferenciais da sua Sessão:
              </h4>
              <ul className="text-xs text-zinc-400 space-y-4">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span>Condução assistida por 45 minutos mesclando rodovia e perímetro urbano expressivo.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span>Apresentação aprofundada dos recursos do piloto automático e do torque imediato.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 bg-amber-500 mt-1.5 flex-shrink-0" />
                  <span>Coffee service VIP em sala executiva privada com assessoria de consórcios e fomento de crédito.</span>
                </li>
              </ul>
            </div>

            {/* Simulated Live Bookings (Local State Sync) */}
            <div className="bg-zinc-950 rounded-xl p-8 border border-zinc-900">
              <h4 className="text-sm font-bold text-zinc-200 mb-6 font-sans uppercase tracking-widest text-center border-b border-zinc-900 pb-4">
                Meus Test Drives ({bookings.length})
              </h4>

              {bookings.length === 0 ? (
                <div className="text-center py-10">
                  <Calendar className="w-8 h-8 text-zinc-800 mx-auto mb-3" />
                  <p className="text-xs text-zinc-500 font-serif italic">Nenhum test-drive agendado neste navegador ainda.</p>
                  <p className="text-[10px] text-zinc-650 mt-1">Preencha o formulário ao lado para reservar sua data!</p>
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                  <AnimatePresence>
                    {bookings.map((b) => (
                      <motion.div
                        key={b.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="bg-zinc-900/60 p-4 rounded-none border border-zinc-900 hover:border-amber-500/20 transition-all text-xs"
                      >
                        <div className="flex justify-between items-start mb-2.5">
                          <div>
                            <div className="font-bold text-zinc-200 uppercase tracking-wide font-sans">{b.name}</div>
                            <div className="text-[10px] text-zinc-500">{b.email}</div>
                          </div>
                          <span className="px-2 py-0.5 rounded-none bg-amber-950/40 text-amber-500 border border-amber-900/30 font-mono text-[9px] uppercase tracking-wider">
                            {b.status}
                          </span>
                        </div>

                        <div className="space-y-1.5 text-zinc-400 text-[11px] border-t border-zinc-850/60 pt-2.5">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                            <span className="truncate">{b.location.split('(')[0]}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                              <span>{b.date.split('-').reverse().join('/')}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-zinc-600" />
                              <span>{b.time}h</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-3.5 pt-2 border-t border-zinc-855/30">
                          <button
                            type="button"
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-[10px] text-red-400 hover:text-white transition-all flex items-center gap-1 bg-red-950/20 px-2 py-1 rounded-none hover:bg-red-800 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            Cancelar
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Success Booking Alert Box */}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 bg-amber-950/20 border border-amber-500/30 rounded-none flex gap-3 text-xs"
              >
                <div className="w-8 h-8 rounded-full bg-amber-950 text-amber-500 flex items-center justify-center flex-shrink-0 border border-amber-800/40">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-zinc-150 uppercase tracking-wider">Test Drive Registrado!</h5>
                  <p className="text-zinc-400 mt-1 leading-relaxed">
                    Seu agendamento exclusivo foi processado. Veja os detalhes na lista ao lado e aguarde nosso contato consultivo.
                  </p>
                </div>
              </motion.div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
