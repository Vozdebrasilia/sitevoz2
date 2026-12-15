import { manualDaily2311 } from './manual-daily-2311';
import { manualDaily0410 } from './manual-daily-0410';
import { manualPolitica1109 } from './manual-politica-1109';
import { manualDaily1209 } from './manual-daily-1209';
import { manualDaily1309 } from './manual-daily-1309';
import { manualDaily1409 } from './manual-daily-1409';
import { manualDaily1509 } from './manual-daily-1509';
import { manualMorning1509 } from './manual-morning-1509';
import { manualPolitica1409 } from './manual-politica-1409';
import { manualPolitica1409Noite } from './manual-politica-1409-noite';

const LOVABLE_FEED = "https://voz-central-ai.lovable.app/api/public/voznews-feed";
const fetchHeaders={'User-Agent':'Mozilla/5.0','Accept':'application/json'};
const categoryPlaceholders:Record<string,string[]>={politica:['https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80'],'distrito-federal':['https://images.unsplash.com/photo-1600320844655-46b5d92823b2?w=800&auto=format&fit=crop&q=80'],turismo:['https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80'],gastronomia:['https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&auto=format&fit=crop&q=80'],saude:['https://images.unsplash.com/photo-1584515901387-a7a1a6337627?w=800&auto=format&fit=crop&q=80'],tecnologia:['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80'],esportes:['https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800&auto=format&fit=crop&q=80'],economia:['https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&auto=format&fit=crop&q=80'],'meio-ambiente':['https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&auto=format&fit=crop&q=80'],internacional:['https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80'],cultura:['https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&auto=format&fit=crop&q=80'],general:['https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&auto=format&fit=crop&q=80']};
const categoryNames:Record<string,string>={politica:'Política','distrito-federal':'Distrito Federal',turismo:'Turismo',gastronomia:'Gastronomia',saude:'Saúde',tecnologia:'Tecnologia',esportes:'Esportes',economia:'Economia','meio-ambiente':'Meio Ambiente',internacional:'Internacional',cultura:'Cultura'};
const categoryColors:Record<string,string>={politica:'bg-red-600','distrito-federal':'bg-blue-600',turismo:'bg-green-600',gastronomia:'bg-orange-500',saude:'bg-purple-600',tecnologia:'bg-blue-500',esportes:'bg-orange-600',economia:'bg-yellow-600','meio-ambiente':'bg-green-700',internacional:'bg-indigo-600',cultura:'bg-pink-600'};
function getImageOverride(item:any):string{const rawTitle=item?.title?.rendered||item?.title||item?.titulo||'';const slug=String(item?.slug||'');const text=`${rawTitle} ${slug}`.toLowerCase();if(text.includes('michelle bolsonaro')&&(text.includes('senado')||text.includes('reta decisiva')||text.includes('liderança')||text.includes('lideranca')))return'https://michellebolsonaro222.com.br/wp-content/uploads/2026/08/MICHELLE-ISOLATED-634x1024.webp';if((text.includes('julio cesar')||text.includes('júlio césar'))&&(text.includes('esporte')||text.includes('semana decisiva')||text.includes('agenda ligada')))return'https://www.camara.leg.br/internet/deputado/bandep/204372.jpg';if(text.includes('datafolha')&&text.includes('lula')&&(text.includes('flávio')||text.includes('flavio')))return'https://sbt-news-assets-prod.s3.sa-east-1.amazonaws.com/lula_flavio_1_444b28cbc9.jpg';if(text.includes('misantropia')&&text.includes('defesa civil'))return'https://classic.exame.com/wp-content/uploads/2026/06/alerta-extremo-misantropia-defesa-civil.png?ims=750x%2Ffilters%3Aquality%2885%29%3Aformat%28webp%29';return'';}
export function decodeHtml(text:string):string{if(!text)return'';return text.replace(/&hellip;/g,'…').replace(/&#8230;/g,'…').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/<[^>]+>/g,'').trim();}
function normalizeLovablePost(item:any){const categorySlug=item.categorySlug||item.category_slug||'distrito-federal';const category=item.category||categoryNames[categorySlug]||'Notícias';const featured=getImageOverride(item)||item.featured_image||item.imagem_url||categoryPlaceholders[categorySlug]?.[0]||categoryPlaceholders.general[0];return{...item,id:item.id,slug:item.slug,title:{rendered:item.title?.rendered||item.title||item.titulo||''},content:{rendered:item.content?.rendered||item.content||item.texto||''},excerpt:{rendered:item.excerpt?.rendered||item.excerpt||item.resumo||''},date:item.date||item.published_at||item.enviado_em||item.created_at,featured_image:featured,categorySlug,category,categoryColor:item.categoryColor||categoryColors[categorySlug]||'bg-blue-600',_embedded:item._embedded||{'wp:featuredmedia':[{source_url:featured}],author:[{name:item.author||'Paulo Fayad'}],'wp:term':[[{name:category,slug:categorySlug}]]}};}
function enrichPostsWithImages(posts:any){const enrich=(post:any)=>{if(!post)return post;const p=normalizeLovablePost(post);if(!p._embedded)p._embedded={};if(!p._embedded['wp:featuredmedia'])p._embedded['wp:featuredmedia']=[{}];if(!p._embedded['wp:featuredmedia'][0])p._embedded['wp:featuredmedia'][0]={};p._embedded['wp:featuredmedia'][0].source_url=p.featured_image;return p;};return Array.isArray(posts)?posts.map(enrich):enrich(posts);}
async function fetchLiveNews(limit=12):Promise<any[]|null>{try{const res=await fetch(`${LOVABLE_FEED}?limit=${limit}`,{method:'GET',headers:fetchHeaders,cache:'no-store'} as any);if(!res.ok)return null;const data=await res.json();const items=Array.isArray(data)?data:data.items;if(!Array.isArray(items))return null;return items.map(normalizeLovablePost);}catch(err){console.error('Error fetching live news:',err);return null;}}
function loadStaticNews():any[]{try{const localNews=require('../public/data/news.json');return Array.isArray(localNews)?localNews.map(normalizeLovablePost):[];}catch(err){console.error('Error loading static news:',err);return[];}}
function byDateDesc(items:any[]){return[...items].sort((a,b)=>new Date(b?.published_at||b?.created_at||b?.date||0).getTime()-new Date(a?.published_at||a?.created_at||a?.date||0).getTime());}
const manualCultura1512 = [
  {
    "id": 2026121501,
    "slug": "es-devlin-teatro-nacional-1512",
    "title": "Luzes e espelhos: Teatro Nacional recebe experiência imersiva gratuita",
    "excerpt": "A exposição Sou o Outro do Outro, da artista Es Devlin, reúne seis instalações participativas em Brasília até 2 de março.",
    "content": "<p>Uma visita ao Teatro Nacional Cláudio Santoro pode se transformar em uma experiência de descobertas sobre a luz, a imagem e o olhar de outras pessoas. A artista britânica Es Devlin apresenta na capital a exposição Sou o Outro do Outro.</p><p>Com curadoria de Marcello Dantas, a mostra reúne seis instalações que aproximam arte, arquitetura e tecnologia. Espelhos e projeções modificam a percepção dos ambientes; outras obras convidam o visitante a desenhar e a observar a natureza.</p><p>Devlin é conhecida pela cenografia de grandes eventos musicais e olímpicos. Nesta exposição, a participação do público é parte da proposta artística.</p><p>A entrada é gratuita, com reserva antecipada. A temporada começou em 2 de dezembro de 2026 e segue até 2 de março de 2027, de terça a domingo, das 12h às 20h.</p><p>Apuração: site oficial da exposição e Brasília Tudo de Bom, 14/12/2026.</p><p>Imagem: Foto de arquivo do Teatro Nacional: Donatas Dabravolskas/Wikimedia Commons (CC BY-SA 4.0), via Brasília Tudo de Bom.</p><p><a href=\"https://souooutrodooutro.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Ingressos e filme oficial da exposição</a></p>",
    "date": "2026-12-15T10:09:00-03:00",
    "categorySlug": "cultura",
    "category": "Cultura",
    "featured_image": "https://brasiliatudodebom.com.br/wp-content/uploads/2026/12/fachada-do-teatro-nacional-claudio-santoro-predio-em-forma-d-1200x675.webp",
    "author": "Redação TV Voz de Brasília"
  },
  {
    "id": 2026121502,
    "slug": "museu-nacional-projecoes-1512",
    "title": "Museu Nacional celebra 20 anos com projeções de arte nesta terça",
    "excerpt": "A comemoração gratuita de 15 de dezembro reúne debates, lançamentos e projeção mapeada prevista para as 19h.",
    "content": "<p>O Museu Nacional da República comemora duas décadas nesta terça-feira (15), com atividades gratuitas das 9h às 20h.</p><p>A programação reúne conversas sobre a trajetória da instituição e os bastidores das exposições, além do lançamento do catálogo comemorativo e do projeto de digitalização #ConectaMuN.</p><p>Por volta das 19h, a previsão é de uma projeção mapeada com trabalhos de artistas do Distrito Federal e de outras regiões brasileiras.</p><p>A celebração ocorre na mesma data de aniversário do arquiteto Oscar Niemeyer, responsável pelo desenho do edifício.</p><p>Apuração: Agência Brasília, 12/12/2026.</p><p>Imagem: Paulo H. Carvalho/Agência Brasília</p><p><a href=\"https://agenciabrasilia.df.gov.br/w/museu-nacional-celebra-20-anos-com-programacao-especial-e-gratuita-nesta-terca-15-\" target=\"_blank\" rel=\"noopener noreferrer\">Programação oficial</a></p>",
    "date": "2026-12-15T10:08:00-03:00",
    "categorySlug": "cultura",
    "category": "Cultura",
    "featured_image": "https://agenciabrasilia.df.gov.br/documents/d/guest/whatsapp-image-2026-12-12-at-11-47-21-jpeg",
    "author": "Redação TV Voz de Brasília"
  },
  {
    "id": 2026121503,
    "slug": "vik-muniz-ccbb-1512",
    "title": "Vik Muniz transforma materiais do cotidiano em arte no CCBB Brasília",
    "excerpt": "A retrospectiva A Olho Nu tem entrada gratuita e segue até 31 de janeiro de 2027.",
    "content": "<p>Materiais comuns ganham novos significados na exposição Vik Muniz – A Olho Nu, em cartaz no Centro Cultural Banco do Brasil em Brasília.</p><p>A retrospectiva, com curadoria de Daniel Rangel, apresenta diferentes fases do artista, que explora a fotografia e a ilusão visual com recursos como açúcar, chocolate e objetos descartados.</p><p>A visita é uma oportunidade de conhecer o processo criativo por trás de imagens que surpreendem tanto pela composição quanto pelos materiais empregados.</p><p>A mostra acontece nas galerias I e II, de terça a domingo, das 9h às 21h, até 31 de janeiro de 2027. A entrada é gratuita, mediante retirada de ingresso.</p><p>Apuração: programação oficial do CCBB Brasília, consultada em 15/12/2026.</p><p>Imagem: Obra de Vik Muniz / divulgação CCBB</p><p><a href=\"https://ccbb.com.br/brasilia/programacao/vik-muniz-a-olho-nu/\" target=\"_blank\" rel=\"noopener noreferrer\">Programação e ingressos</a></p>",
    "date": "2026-12-15T10:07:00-03:00",
    "categorySlug": "cultura",
    "category": "Cultura",
    "featured_image": "https://static.ccbb.com.br/site-2025/2026/10/Vik-3-1024x1024.png",
    "author": "Redação TV Voz de Brasília"
  }
];
function allManual(){return[...manualCultura1512,...manualDaily2311,...manualDaily0410,...manualMorning1509,...manualDaily1509,...manualPolitica1409Noite,...manualPolitica1409,...manualDaily1409,...manualDaily1309,...manualDaily1209,...manualPolitica1109];}
function mergeManual(items:any[]){const manual=allManual().map(normalizeLovablePost);const slugs=new Set(manual.map((p:any)=>p.slug));return byDateDesc([...manual,...items.filter((p:any)=>!slugs.has(p.slug))]);}
export async function getPosts(limit=12){const live=await fetchLiveNews(Math.max(limit,150));const source=live&&live.length>0?live:loadStaticNews();return enrichPostsWithImages(mergeManual(source).slice(0,limit));}
export async function getInterviewPosts(limit=5){const all=await getPosts(150);return all.filter((news:any)=>news.categorySlug==='entrevista'||news.categorySlug==='entrevistas'||news.category==='Agenda Voz').slice(0,limit);}
export async function getPostBySlug(slug:string){const manual=allManual().find((item:any)=>item.slug===slug);if(manual)return enrichPostsWithImages(manual);const all=await fetchLiveNews(150);if(all&&all.length>0){const post=all.find((item:any)=>item.slug===slug);if(post)return enrichPostsWithImages(post);}const fallback=loadStaticNews().find((item:any)=>item.slug===slug);return fallback?enrichPostsWithImages(fallback):null;}
export async function getPostsByCategory(categoryId:number,limit=4){return getPosts(limit);}
export async function getPostsByCategorySlug(slug:string,limit=20,page=1){const all=await getPosts(150);const filtered=all.filter((news:any)=>{if(slug==='entrevista'||slug==='entrevistas')return news.categorySlug==='entrevista'||news.categorySlug==='entrevistas'||news.category==='Agenda Voz';return news.categorySlug===slug;});return filtered.slice((page-1)*limit,page*limit).map(normalizeLovablePost);}