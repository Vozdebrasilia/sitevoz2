import Header from '@/components/layout/Header';
import LatestNews from '@/components/home/LatestNews';
import InterviewsSection from '@/components/home/InterviewsSection';
import Sidebar from '@/components/layout/Sidebar';
import Footer from '@/components/layout/Footer';
import CategoriesSection from '@/components/home/CategorySection';
import { getPosts, getInterviewPosts } from "../lib/wordpress";
import PremiumBanner from '@/components/common/PremiumBanner';
import TrendingBar from '@/components/common/TrendingBar';
import MosaicHighlights from '@/components/common/MosaicHighlights';
import MaceioShowcase from '@/components/home/MaceioShowcase';
import ViralStrip from '@/components/home/ViralStrip';
import InstagramVideoBanner from '@/components/common/InstagramVideoBanner';
import SponsorBanner from '@/components/common/SponsorBanner';
import TopStoryBanner from '@/components/common/TopStoryBanner';
import TerracapBanner from '@/components/common/TerracapBanner';

export const revalidate = 61;

export default async function Home() {
  const feedPosts = await getPosts(150);
  const interviews = await getInterviewPosts(40);

  const posts = feedPosts.filter((p: any) => {
    const texto = `${p?.title?.rendered ?? p?.title ?? ''} ${p?.excerpt?.rendered ?? p?.excerpt ?? ''}`
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return !texto.includes('mercadante') && !texto.includes('podcast com o presidente do bndes') && !(texto.includes('datafolha') && texto.includes('flavio bolsonaro') && !String(p?.date || '').startsWith('2026-10-04'));
  });

  const norm = (p: any) =>
    `${p?.title?.rendered ?? ''} ${p?.excerpt?.rendered ?? ''} ${p?.category ?? ''} ${p?.categorySlug ?? ''}`
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  const isMaceio = (p: any) =>
    /maceio|alagoas|pajucara|ponta verde|praia do frances|maragogi|sao miguel dos milagres/.test(norm(p));

  const maceioPosts = posts.filter(isMaceio);
  const fotoRuim = (p: any) => !p?.featured_image || /\.(gif)$/i.test(String(p.featured_image));

  // A capa agora é 100% orientada pela atualidade: as matérias antigas continuam
  // disponíveis nas seções abaixo, mas não ocupam mais o carrossel principal.
  const recentes = posts
    .filter((p: any) => !fotoRuim(p))
    .sort((a: any, b: any) => {
      const da = new Date(a?.published_at || a?.created_at || a?.date || 0).getTime();
      const db = new Date(b?.published_at || b?.created_at || b?.date || 0).getTime();
      return db - da;
    });

  // A primeira dobra prioriza estritamente as notícias dos últimos dois dias.
  // As matérias anteriores permanecem nas editorias e no arquivo, sem ocupar a vitrine.
  const agora = Date.now();
  const atuais = recentes.filter((p: any) => {
    const data = new Date(p?.published_at || p?.created_at || p?.date || 0).getTime();
    return Number.isFinite(data) && data <= agora + 60 * 60 * 1000 && data >= agora - 48 * 60 * 60 * 1000;
  });
  const capaAtual = atuais.length ? atuais : recentes.slice(0, 8);
  const postsDestaques = [...capaAtual, ...recentes.filter((p: any) => !capaAtual.includes(p))];
  const heroPosts = capaAtual.slice(0, 8);
  const edicao31Posts = [{"id":"tv31-cidadania","slug":"tv31-cidadania","title":{"rendered":"Encontro nacional do SUAS reúne propostas para fortalecer direitos e participação social"},"excerpt":{"rendered":"Reportagem original da TV Voz de Brasília com fonte oficial divulgada em 30/10/2026."},"category":"Cidadania","date":"2026-10-30T20:00:00-03:00","published_at":"2026-10-30T20:00:00-03:00","featured_image":"https://www.gov.br/mds/pt-br/noticias/encontro-nacional-dos-usuarios-do-suas-encerra-programacao-com-construcao-coletiva-de-carta-por-direitos-e-participacao-social/foto-divulgacao-mds/@@images/b0763b39-e1cb-4857-8a07-42949e7c676c.jpeg","href":"/noticias/edicao-31-outubro/#cidadania"},{"id":"tv31-energia","slug":"tv31-energia","title":{"rendered":"Leilão de transmissão termina com R$ 8,8 bilhões em investimentos"},"excerpt":{"rendered":"Reportagem original da TV Voz de Brasília com fonte oficial divulgada em 30/10/2026."},"category":"Energia","date":"2026-10-30T20:00:00-03:00","published_at":"2026-10-30T20:00:00-03:00","featured_image":"https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/leilao-de-transmissao-no-4-2026-termina-com-os-8-lotes-arrematados-e-economia-para-o-consumidor/@@images/image-800-f58692531d8a1d9502228e9a16b5ca09.jpeg","href":"/noticias/edicao-31-outubro/#energia"},{"id":"tv31-saude","slug":"tv31-saude","title":{"rendered":"Belo Horizonte terá hospital 100% SUS com 250 novos leitos"},"excerpt":{"rendered":"Reportagem original da TV Voz de Brasília com fonte oficial divulgada em 30/10/2026."},"category":"Saúde","date":"2026-10-30T20:00:00-03:00","published_at":"2026-10-30T20:00:00-03:00","featured_image":"https://www.gov.br/saude/pt-br/assuntos/noticias/2026/outubro/belo-horizonte-mg-tera-novo-hospital-100-sus-com-oferta-de-servicos-especializados/pauta-bh.jpg/@@images/c935c025-5fc8-4538-af38-f11c57a0c34d.jpeg","href":"/noticias/edicao-31-outubro/#saude"},{"id":"tv31-transportes","slug":"tv31-transportes","title":{"rendered":"Brasil apresenta R$ 262,6 bilhões em projetos de transporte"},"excerpt":{"rendered":"Reportagem original da TV Voz de Brasília com fonte oficial divulgada em 30/10/2026."},"category":"Mobilidade","date":"2026-10-30T20:00:00-03:00","published_at":"2026-10-30T20:00:00-03:00","featured_image":"https://www.gov.br/transportes/pt-br/assuntos/noticias/2026/copy_of_10/em-londres-ministerio-dos-transportes-da-inicio-a-uma-serie-de-reunioes-com-fortes-investidores-estrangeiros-nesta-sexta-30/investidores-estrangeiros-em-londres.jpeg/@@images/image-1280-fcce63ea39740aa64929fc6a24be0fb3.jpeg","href":"/noticias/edicao-31-outubro/#transportes"},{"id":"tv31-cultura","slug":"tv31-cultura","title":{"rendered":"Brasil amplia cooperação internacional em dança"},"excerpt":{"rendered":"Reportagem original da TV Voz de Brasília com fonte oficial divulgada em 30/10/2026."},"category":"Cultura","date":"2026-10-30T20:00:00-03:00","published_at":"2026-10-30T20:00:00-03:00","featured_image":"https://www.gov.br/cultura/pt-br/assuntos/noticias/ministra-da-cultura-destaca-iniciativas-para-o-fortalecimento-da-danca-durante-encontro-internacional-promovido-pela-funarte/carrossel.png/@@images/d15df154-2043-4fb4-a34e-000e3b2b90e5.png","href":"/noticias/edicao-31-outubro/#cultura"}];
  // Destaque principal sempre derivado de uma notícia real do feed, nunca de uma data fixa.
  const topStory = heroPosts[0] || null;
  const secondaryStories = heroPosts.slice(1, 5);


  const categories: { title: string; category: string }[] = [
    { title: 'Política', category: 'politica' }, { title: 'Distrito Federal', category: 'distrito-federal' },
    { title: 'Economia', category: 'economia' }, { title: 'Turismo', category: 'turismo' },
    { title: 'Gastronomia', category: 'gastronomia' }, { title: 'Saúde', category: 'saude' },
    { title: 'Tecnologia', category: 'tecnologia' }, { title: 'Esportes', category: 'esportes' },
    { title: 'Internacional', category: 'internacional' }, { title: 'Cultura', category: 'cultura' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-0">
<section id="edicao-15122026-urgente" aria-label="Edição de 15 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5">
<div className="mb-4 border-b-2 border-amber-400 pb-3"><p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · TERÇA-FEIRA · 15/12/2026</p><h2 className="text-3xl font-black text-slate-900">Entrevista realizada e notícias desta terça-feira</h2></div>
<article className="mb-5 grid gap-4 rounded-xl border border-amber-400 bg-white p-5 shadow-sm md:grid-cols-3"><figure><img src="https://www.gov.br/ans/pt-br/arquivos/acesso-a-informacao/institucional/quem-somos/02092025-img_0497_diretor_wadih_3.jpg" alt="Wadih Damous, diretor-presidente da ANS" className="h-64 w-full rounded-lg object-contain"/><figcaption className="text-xs text-slate-500">Foto institucional: ANS</figcaption></figure><div className="md:col-span-2"><p className="font-bold text-amber-800">ENTREVISTA REALIZADA · 15/12/2026</p><h2 className="text-3xl font-black text-slate-900">Exclusivo: presidente da ANS defende medir inflação médica com IBGE e fala sobre negativas de cobertura</h2><p className="mt-3 text-slate-700">Wadih Damous afirmou a Paulo Fayad que a proposta de medir a inflação médica ainda será debatida na agência; também explicou os direitos dos beneficiários.</p><div className="mt-4 flex flex-wrap gap-3"><a href="https://www.youtube.com/watch?v=vMVMpBXqSe8" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-red-700 px-4 py-3 font-bold text-white">▶ Assista à entrevista completa no YouTube</a><a href="/noticia/paulo-fayad-wadih-damous-ans-1512" className="rounded-lg bg-blue-800 px-4 py-3 font-bold text-white">Leia a reportagem</a></div></div></article>
<div className="grid grid-cols-1 gap-4 lg:grid-cols-2">{[{"title":"Brasil se despede do cacique Raoni, símbolo mundial da defesa dos povos indígenas","cat":"Brasil · Meio ambiente","image":"https://www.gov.br/secretariageral/pt-br/noticias/2026/dezembro/nota-de-pesar-pela-morte-do-cacique-raoni-metuktire/foto-para-site-sg-2026-12-14t200121-789.jpg/@@images/deed0f7a-e1bc-478a-91bf-e9d194434a79.jpeg","credit":"Acervo Funai","lead":"Raoni Metuktire morreu na segunda-feira (14), aos 94 anos, em Mato Grosso. O presidente Lula decretou três dias de luto oficial.","more":"Liderança do povo Kayapó, Raoni projetou internacionalmente a defesa dos territórios indígenas e da floresta. A Funai e a Secretaria-Geral da Presidência divulgaram notas de pesar. O legado de sua atuação permanece no debate sobre direitos e proteção ambiental.","source":"Funai, Secretaria-Geral da Presidência e Agência Brasil, 14/12; edição de 15/12."},{"title":"Celina Leão e Fazenda retomam negociações para preservar o BRB","cat":"Distrito Federal · Economia","image":"https://jovempan.com.br/wp-content/uploads/sites/2/2026/12/Design-sem-nome-2026-12-15T103026.679.png?w=1000","credit":"Washington Costa/Ministério da Fazenda (via Jovem Pan)","lead":"A governadora do DF e o ministro Dario Durigan participam nesta terça-feira (15) de nova rodada de conversas sobre o Banco de Brasília.","more":"A reunião inclui representantes do Banco Central, da Caixa e do BRB. A governadora afirmou na véspera que busca uma solução em poucos dias. As medidas definitivas ainda dependem das negociações.","source":"Agência Brasília, 14/12; Jovem Pan, 15/12, 10h35."},{"title":"Lula encerra agenda do G20 com encontros internacionais previstos","cat":"Internacional · Política","image":"https://agenciagov.ebc.com.br/noticias/202612/lula-viaja-para-o-g20-e-preve-reunioes-com-china-mexico-e-canada/@@images/4b3e6f44-9bc0-4415-9f4a-b4344bfcf668.jpeg","credit":"Ricardo Stuckert/PR · chegada a Miami em 13/12","lead":"No último dia da cúpula na Flórida, nesta terça (15), a agenda do presidente brasileiro prevê conversas com os líderes da China, México e Canadá.","more":"Energia, inteligência artificial e comércio internacional estão entre os temas do encontro. As conversas bilaterais e trilaterais buscam ampliar a cooperação econômica. Os resultados serão conhecidos após as reuniões.","source":"Agência Gov, 14/12; RFI, 15/12, 6h20."},{"title":"Novacap avança nas reformas de travessias do Eixão Sul","cat":"Mobilidade · DF","image":"https://agenciabrasilia.df.gov.br/documents/d/guest/11-12-foto-divulgacao-novacap-jpg","credit":"Novacap/Divulgação","lead":"Passagens subterrâneas da 109 e da 111 Sul estão em fase de conclusão, segundo informação divulgada nesta manhã.","more":"Nove travessias já foram recuperadas. As intervenções incluem pintura, iluminação e reparos nos revestimentos, mantendo espaço de circulação para pedestres.","source":"Agência Brasília, 15/12, 9h41."},{"title":"Bombeiros reforçam cuidados com crianças nas férias","cat":"Saúde · Serviço","image":"https://agenciabrasilia.df.gov.br/documents/d/guest/ponte-jk_3-jpeg","credit":"Divulgação/CBMDF","lead":"Com maior movimento em piscinas e no Lago Paranoá, o CBMDF alerta para a prevenção de afogamentos.","more":"A orientação é manter crianças sob vigilância próxima e constante, respeitar a sinalização e usar coletes adequados em embarcações. Em emergência, ligue 193.","source":"Agência Brasília, 15/12, 7h58."}].map(story => (<article key={story.title} className="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm"><img src={story.image} alt={story.title} className="h-56 w-full object-cover" loading="lazy"/><div className="p-4"><p className="text-xs text-slate-500">{story.credit}</p><p className="font-bold text-amber-800">{story.cat} · 15/12/2026</p><h3 className="text-2xl font-black">{story.title}</h3><p className="mt-2">{story.lead}</p><details className="mt-3"><summary className="cursor-pointer font-bold text-blue-800">Leia mais</summary><p className="mt-2">{story.more}</p></details><p className="mt-3 text-xs text-slate-500">Apuração: {story.source}</p></div></article>))}</div></section>
        <section id="edicao-13122026" aria-label="Edição de 13 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5"><div className="mb-4 border-b-2 border-amber-400 pb-3"><p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · DOMINGO · 13/12/2026</p><h2 className="text-3xl font-black text-slate-900">Brasília: Natal, cultura e serviços neste domingo</h2></div><div className="grid grid-cols-1 gap-4 lg:grid-cols-2">{[{"title":"Natal do Alvorada abre programação cultural gratuita em Brasília","category":"Cultura","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/educacao.jpg","paragraphs":["Brasília ganhou uma nova opção de lazer neste fim de semana. A programação natalina na área de visitação do Palácio da Alvorada começou na noite de sábado (12), com participação do presidente Luiz Inácio Lula da Silva.","O evento reúne apresentações musicais ao ar livre e tem entrada gratuita. A agenda prossegue até 5 de janeiro, aos fins de semana e feriados.","Nas noites de programação, há transporte gratuito saindo da Rodoviária do Plano Piloto. A iniciativa conta com patrocínio da Petrobras e da BB Seguros, por meio da Lei Rouanet."],"source":"Agência Brasil, 12/12, às 21h32"},{"title":"Museu Nacional prepara comemoração de duas décadas","category":"Cultura","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/educacao.jpg","paragraphs":["O Museu Nacional da República terá programação gratuita na terça-feira (15) para celebrar seus 20 anos.","A agenda inclui atividades culturais, lançamentos de publicações e homenagens à trajetória da instituição.","Segundo a Agência Brasília, o espaço recebe cerca de 300 mil visitantes anualmente."],"source":"Agência Brasília, 12/12"},{"title":"Metrô-DF amplia funcionamento neste domingo","category":"Mobilidade","image":"https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80","paragraphs":["O funcionamento do metrô será alterado neste domingo (13), em razão de evento em Taguatinga.","O serviço terá funcionamento até as 23h. Depois das 21h30, os embarques estarão concentrados na Estação Praça do Relógio, conforme divulgação oficial.","As demais estações continuarão disponíveis para desembarque no período adicional."],"source":"Agência Brasília, 11/12"},{"title":"Exposição da Operação Rodovida leva orientações ao Eixão","category":"Serviço","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/saude.jpg","paragraphs":["O Eixão do Lazer recebe neste domingo (13) uma atividade educativa sobre segurança no trânsito.","A programação inclui exposição de equipamentos e veículos de atendimento de urgência, com participação do Samu-DF.","A iniciativa aproxima a população do trabalho das equipes de socorro e incentiva a prevenção de acidentes."],"source":"Agência Brasília, 10/12"}].map((story,index)=>(<article key={story.title} className="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm"><img src={story.image} alt={`Imagem ilustrativa de ${story.category}`} className="h-56 w-full object-cover"/><div className="p-4"><p className="text-xs text-slate-500">Imagem ilustrativa de arquivo</p><p className="mt-1 text-xs font-bold text-amber-800">{story.category} · 13/12</p><h3 className="text-2xl font-black text-slate-900">{story.title}</h3><p className="mt-2 text-justify">{story.paragraphs[0]}</p><details className="mt-3"><summary className="cursor-pointer font-bold text-blue-800">Leia mais</summary>{story.paragraphs.slice(1).map((p)=><p key={p} className="mt-2 text-justify">{p}</p>)}</details><p className="mt-3 text-xs text-slate-500">Apuração: {story.source}</p></div></article>))}</div></section>

        <section id="edicao-11122026" aria-label="Edição de 11 de dezembro de 2026" className="mx-auto max-w-[1400px] px-4 py-5">
          <div className="mb-4 border-b-2 border-amber-400 pb-3"><p className="text-sm font-bold text-amber-800">TV VOZ DE BRASÍLIA · SEXTA-FEIRA · 11/12/2026</p><h2 className="text-3xl font-black text-slate-900">Brasília em pauta: empreendedorismo, serviços e economia</h2></div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {[{"slug":"economia-negocios-consumo","id":"voz1112-0","category":"Empreendedorismo","title":"Sebrae e Congresso colocam pequenos negócios no centro da agenda de 2027","lead":"A agenda de fortalecimento das micro e pequenas empresas ganha importância com a transição tributária, o planejamento de caixa e a capacitação.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10/economia.jpg","source":"Agência Sebrae de Notícias · 08/12","href":"https://www.voznewsbrasil.com.br/economia-negocios-consumo/#voz1112-0"},{"slug":"saude-beleza","id":"voz1112-1","category":"Distrito Federal · Saúde","title":"Celina Leão anuncia mudança no sistema de regulação da saúde do DF","lead":"Nova plataforma pretende integrar a rede pública e reorganizar as filas de consultas, exames e procedimentos.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/saude.jpg","source":"Agência Brasília · 10/12","href":"https://www.voznewsbrasil.com.br/saude-beleza/#voz1112-1"},{"slug":"poder-justica-cidadania","id":"voz1112-2","category":"Poder e Economia","title":"CLDF aprova autorização para transferência do controle do BRB","lead":"A autorização abre caminho para negociação, mas não significa que o banco já tenha sido vendido.","image":"https://upload.wikimedia.org/wikipedia/commons/3/3d/Brasilia_DF_Brasil_-_C%C3%A2mara_legislativa_-_panoramio.jpg","source":"Agência Brasil · 10/12","href":"https://www.voznewsbrasil.com.br/poder-justica-cidadania/#voz1112-2"},{"slug":"educacao-carreiras-cultura","id":"voz1112-8","category":"Trabalho e renda","title":"DF anuncia 963 vagas de emprego para esta sexta-feira","lead":"Oportunidades atendem profissionais de diferentes níveis de escolaridade.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10-v2/educacao.jpg","source":"Agência Brasília · 10/12","href":"https://www.voznewsbrasil.com.br/educacao-carreiras-cultura/#voz1112-8"},{"slug":"economia-negocios-consumo","id":"voz1112-10","category":"Economia","title":"DF prorroga 29 benefícios fiscais de ICMS até 2028","lead":"Medidas abrangem atividades de alimentação, saúde, educação e transporte.","image":"https://www.voznewsbrasil.com.br/assets/verticais-2026-10/economia.jpg","source":"Agência Brasília · 10/12","href":"https://www.voznewsbrasil.com.br/economia-negocios-consumo/#voz1112-10"}].map((story, index) => (
              <article key={story.id} className={`overflow-hidden rounded-xl border border-amber-300 bg-white shadow-sm ${index === 0 ? 'lg:row-span-4' : ''}`}>
                <a href={story.href} className={`block ${index === 0 ? '' : 'sm:flex sm:items-center'}`}>
                  <figure className={index === 0 ? '' : 'sm:w-1/3 sm:shrink-0'}><img src={story.image} alt={`Imagem ilustrativa de ${story.category}`} className={`w-full object-cover ${index === 0 ? 'h-64 lg:h-80' : 'h-36'}`} loading={index === 0 ? 'eager' : 'lazy'} /><figcaption className="px-2 py-1 text-xs text-slate-500">Imagem ilustrativa de arquivo</figcaption></figure>
                  <div className="p-4"><p className="text-xs font-bold text-amber-800">{story.category} · 11/12</p><h3 className={`mt-1 font-black leading-tight text-slate-900 ${index === 0 ? 'text-3xl' : 'text-xl'}`}>{story.title}</h3><p className="mt-2 text-justify text-slate-700">{story.lead}</p><p className="mt-2 text-xs text-slate-500">Apuração: {story.source}</p><strong className="mt-2 block text-sm text-blue-800">Leia mais →</strong></div>
                </a>
              </article>
            ))}
          </div>
        </section>
        <section aria-label="Edição atualizada de 23 de novembro de 2026" className="mx-auto max-w-[1400px] px-4 pt-5 pb-4">
          <div className="rounded-2xl border-2 border-amber-400 bg-gradient-to-r from-slate-950 to-blue-950 px-6 py-6 text-white shadow-xl">
            <span className="text-sm font-black tracking-wider text-amber-300">TV VOZ DE BRASÍLIA · SEGUNDA-FEIRA · 23/11/2026</span>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">Brasília em pauta: as prioridades de Júlio César e Rôney Nemer para 2027</h2>
            <p className="mt-3 max-w-4xl text-base text-blue-100">Duas reportagens autorais analisam o cenário pós-eleitoral do Distrito Federal e os compromissos anunciados pelos parlamentares eleitos.</p>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <a href="/noticia/julio-cesar-reeleito-esporte-protecao-mulheres-2027" className="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-md hover:shadow-xl">
              <img src="https://www.camara.leg.br/internet/deputado/bandep/204372.jpg" alt="Deputado federal Júlio César Ribeiro, fotografia oficial da Câmara" className="h-56 w-full object-cover object-top" />
              <div className="p-5"><span className="text-xs font-black text-amber-700">POLÍTICA · 23/11/2026</span><h3 className="mt-2 text-xl font-extrabold text-slate-900">Júlio César reforça esporte e proteção às mulheres entre prioridades para 2027</h3><p className="mt-2 text-slate-700">Reeleito para a Câmara, o parlamentar defende oportunidades para jovens e fortalecimento de serviços de acolhimento.</p><strong className="mt-3 block text-blue-800">LER REPORTAGEM COMPLETA →</strong></div>
            </a>
            <a href="/noticia/roney-nemer-retorno-cldf-mandato-participativo-2027" className="overflow-hidden rounded-xl border border-amber-300 bg-white shadow-md hover:shadow-xl">
              <img src="https://images.metroimg.com/2022/04/12154107/roney-2.jpg" alt="Rôney Nemer em fotografia real de arquivo" className="h-56 w-full object-cover object-top" />
              <div className="p-5"><span className="text-xs font-black text-amber-700">DISTRITO FEDERAL · 23/11/2026</span><h3 className="mt-2 text-xl font-extrabold text-slate-900">Rôney Nemer prepara retorno à CLDF com proposta de mandato participativo</h3><p className="mt-2 text-slate-700">Deputado distrital eleito destaca saúde, transporte, regularização e diálogo com comunidades.</p><strong className="mt-3 block text-blue-800">LER REPORTAGEM COMPLETA →</strong></div>
            </a>
          </div>
        </section>
        <TrendingBar posts={[...edicao31Posts, ...postsDestaques]} />
        <div className="pt-4 space-y-4">
          {topStory && (
            <div className="max-w-[1400px] mx-auto px-4">
              <TopStoryBanner
                href={topStory.href || `/noticia/${topStory.slug}`}
                kicker={`MANCHETE • ${topStory.category || "BRASIL"} • ${String(topStory.date || topStory.published_at || "").slice(0, 10)}`}
                title={typeof topStory.title === 'object' ? topStory.title?.rendered || '' : topStory.title || ''}
                excerpt={typeof topStory.excerpt === 'object' ? topStory.excerpt?.rendered || '' : topStory.excerpt || ''}
                image={topStory.featured_image}
              />
            </div>
          )}
          <section aria-label="Quatro notícias secundárias verificadas" className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {secondaryStories.map((p: any) => (
              <a key={p.id || p.slug} href={p.href || `/noticia/${p.slug}`} className="block overflow-hidden rounded-xl border border-amber-300 bg-white shadow-md hover:shadow-xl">
                <img src={p.featured_image} alt={String(p?.title?.rendered || 'Imagem documental da reportagem')} className="h-40 w-full object-cover" loading="lazy" />
                <div className="p-4"><small className="text-amber-700 font-bold">{p.category || 'NOTÍCIAS'} • {String(p.date || p.published_at || '').slice(0, 10)}</small><h3 className="text-lg font-bold text-slate-900 mt-2">{p?.title?.rendered || p.title}</h3><span className="text-blue-700 font-bold text-sm mt-3 block">LER REPORTAGEM →</span></div>
              </a>
            ))}
          </section>
          <SponsorBanner sponsor="snaider" />
        </div>
        <div className="w-full bg-[#020617] py-4">
          <div className="mx-auto max-w-[1200px] px-4">
            <img
              src="https://cdn.creativeclaw.co/u/d4de7256/images/b00ab739-9a74-4feb-87f8-859e585a4a0e.png"
              alt="Anuário Brasileiro 25 Anos — 1 milhão de exemplares, mil páginas e espaço para sua logomarca"
              className="mx-auto block h-auto w-full rounded-xl shadow-lg"
              loading="eager"
            />
          </div>
        </div>
        <div className="bg-white pt-8"><div className="max-w-[1400px] mx-auto px-4"><LatestNews posts={[...edicao31Posts, ...capaAtual]} /></div></div>
        <div className="mt-4"><PremiumBanner variant={0} /></div>
        <div className="mt-6"><SponsorBanner sponsor="visao" /></div>
        <ViralStrip />
        <MosaicHighlights posts={[...edicao31Posts, ...postsDestaques]} />
        <div className="mt-6 mb-2"><TerracapBanner /></div>

        <div className="mt-6 mb-2">
          <PremiumBanner variant={3} />
        </div>

        <div className="mt-4 mb-2">
          <SponsorBanner sponsor="lunardi" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-10">{categories.map((c) => (<CategoriesSection key={c.category} title={c.title} category={c.category} />))}</div>
            <aside className="lg:col-span-1"><div className="lg:sticky lg:top-24"><Sidebar /></div></aside>
          </div>
        </div>
        <div className="mb-2"><PremiumBanner variant={1} /></div>
        <div className="mt-4 mb-2"><SponsorBanner sponsor="coreto" /></div>
        {maceioPosts.length > 0 && <MaceioShowcase />}
        <div className="bg-gray-50 py-8"><div className="max-w-[1400px] mx-auto px-4"><InterviewsSection posts={interviews} /></div></div>
        <div className="mt-4 mb-2"><SponsorBanner sponsor="kumon" /></div>
        <div className="mt-2 mb-10"><PremiumBanner variant={2} /></div>
      </main>
      <Footer />
    </div>
  );
}
