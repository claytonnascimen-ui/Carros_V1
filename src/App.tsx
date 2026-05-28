/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Gauge, 
  MapPin, 
  Calendar,
  Sliders, 
  Phone, 
  Mail, 
  Instagram, 
  ArrowRight, 
  Menu, 
  X, 
  Volume2, 
  Shield, 
  Sparkles,
  Info 
} from 'lucide-react';

import { CAR_COLORS, WHEEL_OPTIONS, INTERIOR_OPTIONS, TECH_PACKAGES, AETHER_SPECS } from './data';
import { CarColor, WheelOption, TechPackage } from './types';

// Paths to generated assets
const aetherGTHero = '/src/assets/images/aether_gt_hero_1780006170620.png';
const aetherGTInterior = '/src/assets/images/aether_gt_interior_1780006189486.png';

// Subcomponents
import Specs from './components/Specs';
import Configurator from './components/Configurator';
import FinancingCalculator from './components/FinancingCalculator';
import BookingForm from './components/BookingForm';
import Faq from './components/Faq';

export default function App() {
  // Mobile menu control
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Navbar scroll visual effect
  const [scrolled, setScrolled] = useState(false);

  // Configuration state (flows into configurator and calculator)
  const [selectedColor, setSelectedColor] = useState<CarColor>(CAR_COLORS[0]);
  const [selectedWheels, setSelectedWheels] = useState<WheelOption>(WHEEL_OPTIONS[0]);
  const [selectedInterior, setSelectedInterior] = useState(INTERIOR_OPTIONS[0]);
  const [selectedTech, setSelectedTech] = useState<TechPackage>(TECH_PACKAGES[0]);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Audio system review helper state
  const [soundTestOn, setSoundTestOn] = useState(false);

  const basePrice = 489900;
  const totalPrice = basePrice + selectedColor.price + selectedWheels.price + selectedInterior.price + selectedTech.price;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSubscribed(false), 5000);
    }
  };

  return (
    <div id="landing-page-root" className="min-h-screen bg-zinc-950 font-sans text-zinc-300 selection:bg-amber-500 selection:text-zinc-950">
      
      {/* 1. INFORMATIONAL TAPE HEADER */}
      <div className="bg-zinc-900 border-b border-zinc-900 py-2.5 px-4 text-center text-[10px] font-mono tracking-[0.25em] text-zinc-400 font-medium">
        ✨ SHOWROOMS EM SÃO PAULO, RIO, CURITIBA E BH | <span className="text-amber-500 font-bold">FINANCIAMENTO TAXA ESPECIAL DE 0,89% A.M.</span>
      </div>

      {/* 2. STICKY GLASS NAVIGATION BAR */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900 py-3.5' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Name */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-none bg-amber-500 flex items-center justify-center text-zinc-950 font-bold font-mono tracking-tighter shadow-lg shadow-amber-950/50">
              Æ
            </div>
            <span className="font-sans font-black text-lg tracking-[0.15em] text-zinc-100 group-hover:text-amber-500 transition-colors uppercase">
              Aether
            </span>
            <span className="font-mono text-[9px] bg-amber-950/60 text-amber-500 px-2 py-0.5 rounded-none border border-amber-900/30">
              GT
            </span>
          </a>

          {/* Desktop Navigation Menu Links */}
          <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
            <a href="#especificacoes" className="hover:text-amber-500 transition-colors">Especificações</a>
            <a href="#detalhes" className="hover:text-amber-500 transition-colors">Santuário IA</a>
            <a href="#configurador" className="hover:text-amber-500 transition-colors">Configurador</a>
            <a href="#financiamento" className="hover:text-amber-500 transition-colors">Simular CDC</a>
            <a href="#agendar" className="hover:text-amber-500 transition-colors">Agendar Test-Drive</a>
            <a href="#faq" className="hover:text-amber-500 transition-colors">Dúvidas</a>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="#configurador" 
              className="px-5 py-3 rounded-none border border-zinc-800 hover:border-zinc-750 bg-zinc-900/40 text-zinc-200 font-bold text-[10px] tracking-widest uppercase transition-all hover:bg-zinc-900"
            >
              Montar Carro
            </a>
            
            <a 
              href="#agendar" 
              className="group relative px-6 py-3 bg-amber-500 hover:bg-white text-zinc-950 font-black text-[10px] tracking-[0.15em] uppercase transition-colors"
            >
              Test-Drive VIP
              <div className="absolute -top-1.5 -right-1.5 w-full h-full border border-zinc-100 -z-10 group-hover:top-0 group-hover:right-0 transition-all"></div>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button 
            type="button" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu drawer */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950 border-b border-zinc-900 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 text-xs font-bold uppercase tracking-widest text-zinc-400 flex flex-col">
              <a href="#especificacoes" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1.5 transition-colors">Especificações</a>
              <a href="#detalhes" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1.5 transition-colors">Conforto & IA</a>
              <a href="#configurador" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1.5 transition-colors">Configurador</a>
              <a href="#financiamento" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1.5 transition-colors">Simular CDC</a>
              <a href="#agendar" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1.5 transition-colors">Agendar Test-Drive</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-white py-1.5 transition-colors">Dúvidas</a>
              
              <div className="pt-4 border-t border-zinc-900 flex flex-col gap-3">
                <a 
                  href="#configurador" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 rounded-none border border-zinc-800 bg-zinc-900 text-center text-xs font-bold text-zinc-200"
                >
                  Montar Meu Carro
                </a>
                <a 
                  href="#agendar" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 rounded-none bg-amber-500 text-zinc-950 text-center text-xs font-black uppercase tracking-wider"
                >
                  Agendar Test-Drive
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </nav>

      {/* 3. HERO EMBEDDED PREVIEW */}
      <header className="relative pt-12 pb-24 md:py-32 overflow-hidden bg-zinc-950">
        
        {/* Subtle grid background wrapper */}
        <div className="absolute inset-0 bg-[radial-gradient(#1c1c1f_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />
        
        {/* High ambient neon flare on the bottom */}
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-4/6 h-96 bg-amber-950/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Sales Copy */}
            <div className="lg:col-span-5 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-950/50 border border-amber-900/40 rounded-full text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-amber-500 select-none">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                <span>Edição Limitada 2026</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black font-sans text-zinc-100 tracking-tight leading-none uppercase">
                Aether GT <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-650">Pure Power.</span>
              </h1>

              <p className="text-sm sm:text-base text-zinc-400 font-serif italic leading-relaxed max-w-lg mx-auto lg:mx-0">
                A união majestosa de performance bruta e sustentabilidade impecável. Cavalga o asfalto com silêncio absoluto eletrônico, indo de <strong className="text-zinc-200">0 a 100 km/h em 2.4 segundos</strong> sem emitir uma única grama de fumaça.
              </p>

              {/* Specs Micro badges */}
              <div className="grid grid-cols-3 gap-3 pt-6 max-w-md mx-auto lg:mx-0">
                <div className="bg-zinc-900 p-4.5 rounded-none border border-zinc-900 font-mono text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                  <span className="text-2xl font-serif italic font-light text-white block leading-tight">{AETHER_SPECS.acceleration}</span>
                  <span className="text-[9px] text-zinc-550 uppercase tracking-[0.2em] block mt-1">0-100 km/h</span>
                </div>

                <div className="bg-zinc-900 p-4.5 rounded-none border border-zinc-900 font-mono text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                  <span className="text-2xl font-serif italic font-light text-white block leading-tight">{AETHER_SPECS.range}</span>
                  <span className="text-[9px] text-zinc-550 uppercase tracking-[0.2em] block mt-1">Autonomia</span>
                </div>

                <div className="bg-zinc-900 p-4.5 rounded-none border border-zinc-900 font-mono text-center relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
                  <span className="text-2xl font-serif italic font-light text-white block leading-tight">{AETHER_SPECS.power}</span>
                  <span className="text-[9px] text-zinc-550 uppercase tracking-[0.2em] block mt-1">Potência</span>
                </div>
              </div>

              {/* Call to action group */}
              <div className="pt-8 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
                <a 
                  href="#configurador" 
                  className="group relative px-8 py-4 bg-amber-500 hover:bg-white text-zinc-950 font-black text-xs tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2"
                >
                  <Sliders className="w-4 h-4 text-zinc-950" />
                  Configurar Meu Carro
                  <div className="absolute -top-1.5 -right-1.5 w-full h-full border border-zinc-100 -z-10 group-hover:top-0 group-hover:right-0 transition-all"></div>
                </a>
                
                <a 
                  href="#agendar" 
                  className="px-8 py-4 rounded-none border border-zinc-800 hover:border-zinc-650 bg-zinc-900/40 hover:bg-zinc-950 text-zinc-200 font-bold text-xs tracking-widest uppercase transition-all text-center flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-amber-500" />
                  Agendar Test-Drive
                </a>
              </div>
            </div>

            {/* Premium Car Hero Image Rendering */}
            <div className="lg:col-span-7 flex justify-center items-center relative mt-10 lg:mt-0 select-none">
              
              {/* Backlight flare glow */}
              <div className="absolute w-72 h-72 bg-amber-950/10 rounded-full blur-[80px]" />

              <motion.img
                initial={{ opacity: 0, scale: 0.93, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
                src={aetherGTHero}
                alt="Aether GT Esportivo Sedan Elétrico Titanium"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain drop-shadow-[0_28px_28px_rgba(0,0,0,0.85)] rounded-none max-w-2xl relative z-10"
              />

              {/* Horizontal bottom reflection shadow */}
              <div className="absolute bottom-2 w-4/5 h-6 bg-zinc-950 blur-lg rounded-full opacity-70" />
            </div>

          </div>
        </div>
      </header>

      {/* 4. KEY PERFORMANCE SPECS GRID */}
      <Specs />

      {/* 5. INTERIOR & SMART EXPERIENCE SHOWCASE */}
      <section id="detalhes" className="py-24 bg-zinc-900/40 border-t border-zinc-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Beautiful generated Interior Image */}
            <div className="lg:col-span-6 relative pr-3">
              <div className="absolute -top-10 -left-10 w-44 h-44 bg-amber-955/5 rounded-full blur-3xl pointer-events-none" />
              
              {/* Border framing accent */}
              <div className="absolute inset-0 border border-zinc-900 rounded-none -translate-x-3 translate-y-3 pointer-events-none" />

              <motion.img
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                src={aetherGTInterior}
                alt="Interior Luxo e Alta Tecnologia do Aether GT"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover rounded-none relative z-10 border border-zinc-900 shadow-2xl"
              />
            </div>

            {/* Right: Technical design write-up */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[10px] uppercase font-mono tracking-[0.4em] text-amber-500 bg-amber-950/60 px-4 py-1.5 rounded-full border border-amber-900/40 inline-block">
                Espaço Interno & Acústica
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-sans text-zinc-100 tracking-tight leading-tight uppercase">
                Um santuário tecnológico sobre rodas
              </h2>
              <p className="text-zinc-400 font-serif italic text-lg leading-relaxed">
                A cabine do Aether GT foi forjada seguindo o minimalismo escandinavo com materiais de alto padrão. O monumental painel abriga uma tela panorâmica flutuante que integra navegação inteligente e controles biométricos avançados.
              </p>

              {/* Bento Details Bullets */}
              <div className="space-y-4 pt-4">
                
                {/* Bullet 1 */}
                <div className="flex gap-4 items-start p-5 rounded-none border border-zinc-900 bg-zinc-950/40">
                  <div className="p-2.5 rounded-none bg-zinc-900 text-amber-500 border border-zinc-850 flex-shrink-0">
                    <Shield className="w-5 h-5 text-amber-505" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-200">Climatização Ativa Purificadora</h4>
                    <p className="text-zinc-500 text-xs mt-1 leading-relaxed">Filtros HEPA de nível hospitalar retêm 99,97% de partículas e microrganismos prejudiciais antes de entrarem na cabine.</p>
                  </div>
                </div>

                {/* Bullet 2 */}
                <div className="flex gap-4 items-start p-5 rounded-none border border-zinc-900 bg-zinc-950/40">
                  <div className="p-2.5 rounded-none bg-zinc-900 text-amber-500 border border-zinc-850 flex-shrink-0">
                    <Volume2 className="w-5 h-5 text-amber-505" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-200">Palco Acústico Dolby Atmos</h4>
                      
                      {/* Audio simulation button */}
                      <button 
                        type="button"
                        id="sound-test-btn"
                        onClick={() => setSoundTestOn(!soundTestOn)}
                        className={`text-[9px] uppercase font-mono tracking-widest px-2.5 py-1 rounded-none border transition-all cursor-pointer ${
                          soundTestOn 
                            ? 'bg-amber-500 text-zinc-950 border-amber-450' 
                            : 'bg-zinc-950 text-zinc-400 hover:text-zinc-100 border-zinc-850'
                        }`}
                      >
                        {soundTestOn ? 'Tocando Demo Espacial 🔊' : 'Testar Som Demo'}
                      </button>
                    </div>
                    <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">Acústica de nível profissional com 22 alto-falantes que cancelam ruídos externos de forma ativa.</p>
                    
                    {soundTestOn && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 p-4 rounded-none bg-amber-955/15 border border-amber-500/30 text-[10px] text-amber-500 flex items-center justify-between"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
                          <span className="font-mono uppercase tracking-wider">Simulando Graves Espaciais de Cinema...</span>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => setSoundTestOn(false)}
                          className="text-[9px] uppercase font-mono text-zinc-400 hover:text-white underline font-bold cursor-pointer"
                        >
                          Parar
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. DYNAMIC CUSTOM BUILD CONFIGURATOR */}
      <Configurator
        heroImage={aetherGTHero}
        selectedColor={selectedColor}
        setSelectedColor={setSelectedColor}
        selectedWheels={selectedWheels}
        setSelectedWheels={setSelectedWheels}
        selectedInterior={selectedInterior}
        setSelectedInterior={setSelectedInterior}
        selectedTech={selectedTech}
        setSelectedTech={setSelectedTech}
        totalPrice={totalPrice}
      />

      {/* 7. REAL INTERACTIVE FINANCING CALCULATOR */}
      <FinancingCalculator totalPrice={totalPrice} />

      {/* 8. TEST DRIVE SCHEDULATION (LOCAL PERSISTENCE) */}
      <BookingForm />

      {/* 9. FAQ ACCORDION SECTION */}
      <Faq />

      {/* 10. NEWSLETTER & CO-MARKETING GRID */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 rounded-xl p-8 border border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h4 className="text-zinc-200 font-sans text-xs uppercase tracking-widest font-black mb-1.5">Receba nosso portfólio completo</h4>
              <p className="text-zinc-500 font-serif italic text-sm">Fique sabendo em primeira mão sobre novas aberturas, taxas e atualizações.</p>
            </div>
            
            <div className="w-full md:w-auto flex-shrink-0">
              {!newsletterSubscribed ? (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full max-w-sm">
                  <input
                    type="email"
                    required
                    placeholder="Seu e-mail principal"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 w-full sm:w-64 px-4 py-3 bg-zinc-950 border border-zinc-900 rounded-none text-xs text-zinc-200 outline-none focus:border-amber-500 placeholder-zinc-650"
                  />
                  <button
                    id="subscribe-newsletter-btn"
                    type="submit"
                    className="group relative px-6 py-3 bg-amber-500 hover:bg-white text-zinc-950 font-black uppercase text-[10px] tracking-wider transition-colors cursor-pointer"
                  >
                    Inscrever
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-amber-955/15 border border-amber-500/30 text-xs py-3.5 px-6 rounded-none font-mono tracking-wider text-amber-505"
                >
                  🎉 E-mail cadastrado com sucesso! Verifique seu inbox em minutos.
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. ULTIMATE HIGH-END FOOTER */}
      <footer className="bg-zinc-950 py-16 text-xs text-zinc-500 border-t border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* About / Manifesto */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-none bg-amber-950/40 border border-amber-900/30 flex items-center justify-center text-amber-500 font-bold font-mono">
                  Æ
                </div>
                <span className="font-sans font-black text-xs tracking-widest text-zinc-200">AETHER AUTOMOTIVE</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed font-serif italic">
                Revolucionando a locomoção urbana com motores elétricos avançados de indução livre de terras raras, inteligência de ponta e refinamento impecável.
              </p>
            </div>

            {/* Quick anchors map */}
            <div className="space-y-3">
              <h5 className="font-bold text-zinc-200 uppercase tracking-widest font-sans text-[10px]">Âncoras de Navegação</h5>
              <ul className="space-y-2 text-[11px] font-medium text-zinc-450">
                <li><a href="#especificacoes" className="hover:text-amber-550 transition-colors">Ficha Técnica e Motores</a></li>
                <li><a href="#detalhes" className="hover:text-amber-550 transition-colors">Santuário e Som Ativo</a></li>
                <li><a href="#configurador" className="hover:text-amber-550 transition-colors">Estúdio de Cores & Rodas</a></li>
                <li><a href="#financiamento" className="hover:text-amber-550 transition-colors">Matriz CDC e Simulação</a></li>
              </ul>
            </div>

            {/* Regional showrooms location */}
            <div className="space-y-3">
              <h5 className="font-bold text-zinc-200 uppercase tracking-widest font-sans text-[10px]">Showrooms Oficiais</h5>
              <ul className="space-y-2 text-[11px] leading-relaxed text-zinc-450">
                <li>📍 <strong className="text-zinc-350">São Paulo</strong> - Av. Europa, 1850 - Jardins</li>
                <li>📍 <strong className="text-zinc-350">Rio de Janeiro</strong> - Av. das Américas, 4300 - Barra</li>
                <li>📍 <strong className="text-zinc-350">Curitiba</strong> - Al. Presidente Taunay, 900 - Batel</li>
                <li>📍 <strong className="text-zinc-350">Belo Horizonte</strong> - R. Sergipe, 1200 - Savassi</li>
              </ul>
            </div>

            {/* Support info */}
            <div className="space-y-3">
              <h5 className="font-bold text-zinc-200 uppercase tracking-widest font-sans text-[10px]">Suporte de Reservas</h5>
              <ul className="space-y-2 text-[11px] text-zinc-450">
                <li className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-zinc-650" /> 0800 555 4384</li>
                <li className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-zinc-650" /> concierge@aetherauto.com</li>
                <li className="flex items-center gap-1.5 pt-1.5">
                  <a href="https://instagram.com" className="p-1.5 bg-zinc-900 hover:bg-zinc-850 rounded-none border border-zinc-850 text-amber-550 hover:text-white transition-all">
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Legal constraints */}
          <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-zinc-650">
            <div className="text-center md:text-left leading-relaxed max-w-2xl">
              © {new Date().getFullYear()} Aether Automotive do Brasil Importadora Ltda. Todos os direitos reservados. Todas as simulações dependem de aprovação bancária CDC. O valor de referência não inclui impostos locais sobre frete regional.
            </div>
            <div className="flex gap-4 font-bold uppercase font-mono text-[9px] tracking-wider">
              <a href="#" className="hover:underline hover:text-zinc-400">Políticas</a>
              <a href="#" className="hover:underline hover:text-zinc-400">Contrato de Reserva</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

