import type { Metadata } from 'next';
import Link from 'next/link';

const reader = 'https://anuario-brasileiro-25-anos-2027.bonny-orbit-3000.chatgpt.site';
export const metadata: Metadata = {
  title: 'Vem aí! Anuário Brasileiro 25 anos — edição histórica | TV Voz de Brasília',
  description: 'Folheie gratuitamente as 372 páginas da última edição impressa do Anuário Brasileiro.',
  openGraph: { title: 'Anuário Brasileiro — 25ª edição histórica', description: 'Um quarto de século contando a história do Brasil. Folheie agora.', images: [reader + '/livro-25-anos.jpg'] },
};
export default function AnuarioBrasileiro() {
  return (
    <main className="min-h-screen bg-[#082a20] px-3 py-5 text-white md:px-8">
      <div className="mx-auto max-w-[1440px]">
        <Link href="/" className="inline-flex mb-5 rounded-lg border border-amber-400 px-4 py-2 text-sm font-semibold text-amber-300">‹ Voltar à Voz de Brasília</Link>
        <article className="rounded-2xl border border-amber-400/70 bg-[#103b2c] shadow-xl overflow-hidden">
          <div className="grid items-center gap-5 p-5 md:grid-cols-[220px_1fr] md:p-8">
            <img src={reader + '/livro-25-anos.jpg'} alt="Capa original do Anuário Brasileiro 25 anos, com fotografia de Lula por Ricardo Stuckert" className="mx-auto max-h-[280px] max-w-full object-contain rounded-xl" />
            <div>
              <p className="mb-2 text-2xl font-black tracking-widest text-amber-300 motion-safe:animate-pulse" style={{ textShadow: '0 0 8px #ffd86a, 0 0 20px #ffba47' }}>VEM AÍ!</p>
              <h1 className="text-3xl md:text-5xl font-black leading-tight">25ª edição do Anuário Brasileiro</h1>
              <p className="mt-2 text-xl font-bold text-amber-200">Edição histórica • A última impressa</p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-green-50">Quarenta anos de jornalismo e um quarto de século de edições. Nas 372 páginas do Anuário, o leitor reencontra as vozes que fazem o Brasil: autoridades, empresários, pessoas da comunidade, diplomatas e protagonistas das nossas entrevistas, além dos cadernos de ministérios, turismo, negócios, meio ambiente e muito mais. A edição digital já pode ser folheada gratuitamente.</p>
              <a href="#folhear" className="mt-5 inline-flex rounded-lg bg-amber-300 px-5 py-3 font-bold text-green-950">Começar a folhear</a>
            </div>
          </div>
          <section id="folhear" className="scroll-mt-4 border-t border-amber-400/50 bg-[#071e17] px-1 py-3 md:px-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-3">
              <h2 className="text-xl font-bold text-amber-200">Leia a edição completa</h2>
              <a href={reader} target="_blank" rel="noopener noreferrer" className="rounded-md border border-amber-300 px-3 py-2 text-sm font-semibold text-amber-200">Abrir em tela cheia</a>
            </div>
            <iframe src={reader + '/?embed=1'} title="Anuário Brasileiro — leitor folheável de 372 páginas" className="block w-full border-0 rounded-xl bg-[#071e17]" style={{ height: 'min(1100px, max(880px, 95vh))' }} allowFullScreen />
          </section>
        </article>
      </div>
    </main>
  );
}