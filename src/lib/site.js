// ---------------------------------------------------------------------------
// CONFIRMAR COM O ISRAEL antes de publicar.
// Estes dois valores vieram do site antigo (israel-cinematic) e não foram
// verificados. O número de WhatsApp tem 14 dígitos — celular brasileiro tem 13
// (55 + DDD + 9 + 8 dígitos), então provavelmente há um dígito a mais.
// O e-mail é claramente um placeholder do site antigo.
// ---------------------------------------------------------------------------
export const contact = {
  whatsapp: '55199933751228', // <- CONFERIR
  email: 'contato@israel.com', // <- CONFERIR
  instagram: 'israelbantim.film',
};

export const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  'Oi, Israel. Vim pelo site e quero um orçamento de vídeo.'
)}`;

export const instagramUrl = `https://instagram.com/${contact.instagram}`;

export const nav = [
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
];

// Perfis de dor — o visitante precisa se reconhecer em pelo menos um.
export const painPoints = [
  {
    img: '/images/israel-c1.jpg',
    text: 'Já gravou no celular, postou, e viu o vídeo sumir no feed sem trazer um cliente sequer.',
    hot: 'sem trazer um cliente sequer',
  },
  {
    img: '/images/israel-c2.jpg',
    text: 'Precisa de material que aguente rodar em anúncio, no site e no Instagram sem parecer amador.',
    hot: 'sem parecer amador',
  },
  {
    img: '/images/israel-c3.jpg',
    text: 'Quer passar a pauta e receber o vídeo pronto, sem virar diretor de produção no meio do corre.',
    hot: 'receber o vídeo pronto',
  },
];

// ---------------------------------------------------------------------------
// PORTFÓLIO — PRECISA DE MATERIAL NOVO.
// Os dois arquivos disponíveis (01.mp4 e 02.mp4) são o mesmo conteúdo: um reel
// de teste de equipamento gravado numa clínica, com legenda queimada e marca
// d'água do TikTok. Não são peças finalizadas de cliente. Estão rotulados aqui
// pelo que realmente são. Troque por trabalhos reais assim que possível — é o
// item que mais pesa na conversão desta página.
//
// Para adicionar: jogue o arquivo em public/videos/, gere o poster com
//   ffmpeg -ss 2 -i public/videos/SEU.mp4 -frames:v 1 -vf scale=540:-2 public/videos/poster-SEU.jpg
// e acrescente um objeto nesta lista. O grid se ajusta sozinho.
//
// Durações medidas nos arquivos com ffprobe — não são estimativas.
// ---------------------------------------------------------------------------
export const works = [
  {
    id: 'reel-01',
    src: '/videos/02.mp4',
    poster: '/videos/poster-02.jpg',
    category: 'Bastidores',
    title: 'Teste de set — ZVE-10 e 23mm',
    duration: '00:14',
    featured: true,
  },
  {
    id: 'reel-02',
    src: '/videos/01.mp4',
    poster: '/videos/poster-01.jpg',
    category: 'Bastidores',
    title: 'Montagem de luz em locação',
    duration: '00:16',
    featured: false,
  },
];

export const services = [
  {
    n: '01',
    name: 'Publicidade',
    desc: 'Comerciais e campanhas com direção, captação e finalização de ponta a ponta.',
  },
  {
    n: '02',
    name: 'Clipe Musical',
    desc: 'Clipes, registros de show e conteúdo promocional para artistas.',
  },
  {
    n: '03',
    name: 'Gastronomia',
    desc: 'Food film para restaurantes: textura, vapor, corte no tempo certo.',
  },
  {
    n: '04',
    name: 'Institucional',
    desc: 'Vídeos de marca, cases e entrevistas para comunicação interna e externa.',
  },
  {
    n: '05',
    name: 'Eventos',
    desc: 'Cobertura de casamentos, formaturas e eventos corporativos.',
  },
  {
    n: '06',
    name: 'Social Media',
    desc: 'Reels e cortes verticais pensados para o formato de cada canal.',
  },
];

export const marquee = [
  'Publicidade',
  'Clipe Musical',
  'Gastronomia',
  'Institucional',
  'Eventos',
  'Social Media',
];
