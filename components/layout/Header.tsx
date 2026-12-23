'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X, Play } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainMenuItems = [
    { label: 'Início', href: '/' },
    { label: 'Entrevistas', href: '/entrevistas' },
    { label: 'Vídeos Virais', href: '/videos' },
    { label: 'Política', href: '/categoria/politica' },
    { label: 'Distrito Federal', href: '/categoria/distrito-federal' },
    { label: 'Turismo', href: '/categoria/turismo' },
    { label: 'Saúde', href: '/categoria/saude' },
    { label: 'Tecnologia', href: '/categoria/tecnologia' },
    { label: 'Esportes', href: '/categoria/esportes' },
    { label: 'Economia', href: '/categoria/economia' },
    { label: 'Internacional', href: '/categoria/internacional' },
    { label: 'CLUBE DE PERMUTAS', href: '/clube-de-permutas' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md transition-all duration-300">
        <div className="bg-gradient-to-r from-green-700 to-green-600 py-2">
          <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-4 text-white text-xs">
              <span>Brasília, {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-4 text-white text-xs">
              <a href="#" className="hover:text-yellow-300 transition-colors flex items-center gap-1">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </a>
              <a href="https://www.instagram.com/tvvozdebrasilia/" target="_blank" rel="noreferrer" className="hover:text-yellow-300 transition-colors flex items-center gap-1">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                Instagram
              </a>
              <a href="https://www.youtube.com/@VozdebrasiliaTV/featured" target="_blank" rel="noreferrer" className="hover:text-yellow-300 transition-colors flex items-center gap-1">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
                </svg>
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-8">
            <Link href="/" className="flex items-center group">
              <img src="/logo.png?v=3" alt="TV Voz de Brasília" className="h-16 w-auto object-contain !transform-none !animate-none" style={{ animation: "none", transform: "none" }} />
            </Link>

            <div className="hidden lg:block flex-1 max-w-md">
              <div className="relative">
                <input type="text" placeholder="Buscar notícias..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent" />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-green-600 transition-colors"><Search className="w-5 h-5" /></button>
              </div>
            </div>

            <Link href="/entrevistas" className="hidden lg:flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-2.5 rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg">
              <Play className="w-4 h-4 fill-white" />
              <span className="font-semibold">Últimas Entrevistas</span>
            </Link>

            <button className="lg:hidden text-gray-700" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>{isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</button>
          </div>
        </div>

        <nav className="border-t border-gray-200 hidden lg:block">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="flex items-center gap-6 overflow-x-auto">
              {mainMenuItems.map((item) => (
                <Link key={item.href} href={item.href} className="py-3 text-sm font-medium text-gray-700 hover:text-green-600 whitespace-nowrap border-b-2 border-transparent hover:border-green-600 transition-all">{item.label}</Link>
              ))}
            </div>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="max-w-[1400px] mx-auto px-4 py-4">
              <div className="mb-4"><input type="text" placeholder="Buscar notícias..." className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600" /></div>
              <div className="space-y-2">
                {mainMenuItems.map((item) => (
                  <Link key={item.href} href={item.href} className="block py-2 text-gray-700 hover:text-green-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>{item.label}</Link>
                ))}
                <Link href="/entrevistas" className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-4 py-2 rounded-lg justify-center mt-4" onClick={() => setIsMobileMenuOpen(false)}>
                  <Play className="w-4 h-4 fill-white" />
                  <span className="font-semibold">Últimas Entrevistas</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
      <section aria-label="Matéria principal: Anuário Brasileiro — edição histórica" id="anuario25-edicao-historica" className="relative mx-3 my-4 max-w-[1240px] overflow-hidden rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-[#051d15] via-[#103b2c] to-[#071f17] text-white shadow-[0_0_22px_rgba(245,203,88,0.25)] md:mx-auto">
        <Link href="/anuario-brasileiro" className="grid items-center gap-4 p-4 sm:grid-cols-[240px_1fr] sm:gap-8 sm:p-7">
          <img src="https://anuario-brasileiro-25-anos-2027.bonny-orbit-3000.chatgpt.site/livro-25-anos.jpg" alt="Capa original do Anuário Brasileiro 25 anos, em livro com lombada dourada — fotografia de Lula por Ricardo Stuckert" className="mx-auto h-44 w-auto max-w-full rounded-lg object-contain sm:h-64 md:h-72" />
          <div className="text-center sm:text-left">
            <p className="text-sm font-extrabold tracking-[.17em] text-amber-200">ESPECIAL DE LANÇAMENTO</p>
            <p className="mt-3 text-4xl font-black tracking-wider text-amber-300 motion-safe:animate-pulse sm:text-5xl" style={{ textShadow: '0 0 7px #ffda66, 0 0 20px #ffa83f, 0 0 35px #a56e1a' }}>VEM AÍ!</p>
            <h2 className="mt-3 text-2xl font-black leading-tight sm:text-4xl">Anuário Brasileiro: 25ª edição histórica</h2>
            <p className="mt-2 text-lg font-bold text-amber-100 sm:text-2xl">A última edição impressa. Um quarto de século de história.</p>
            <p className="mt-3 text-sm leading-relaxed text-green-50 sm:text-base">372 de 1.000 páginas diagramadas • 40 anos de jornalismo • Entrevistas, ministérios, diplomacia, cultura e muito mais.</p>
            <span className="mt-4 inline-flex rounded-lg bg-amber-300 px-5 py-3 text-base font-black text-green-950 shadow-md">FOLHEIE AGORA ›</span>
          </div>
        </Link>
      </section>

      <section className="bg-white border-b border-amber-300"><div className="max-w-[1400px] mx-auto px-4 py-5 flex flex-wrap justify-center items-center gap-8 md:gap-16"><a href="https://www.voznewsbrasil.com.br/" target="_blank" rel="noopener noreferrer"><img src="https://www.voznewsbrasil.com.br/logo-voznews-oficial.png" alt="Voz News Brasil" className="max-w-[230px] max-h-[75px] object-contain"/></a><a href="https://www.xelvya.com/" target="_blank" rel="noopener noreferrer" className="text-3xl font-bold text-blue-950">XELVYA AI</a></div></section>
    </>
  );
}
