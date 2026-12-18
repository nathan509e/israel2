// ---------------------------------------------------------------------------
// CONFIRMAR COM O ISRAEL antes de publicar.
// Estes dois valores vieram do site antigo (israel-cinematic) e não foram
// verificados. O número de WhatsApp tem 14 dígitos — celular brasileiro tem 13
// (55 + DDD + 9 + 8 dígitos), então provavelmente há um dígito a mais.
// O e-mail é claramente um placeholder do site antigo.
// ---------------------------------------------------------------------------
export const contact = {
  whatsapp: '5519993751228',
  email: 'contato@israel.com', // <- CONFERIR
  instagram: 'israelbantim.film',
};

export const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
  'Oi, Israel. Vim pelo site e quero um orçamento de vídeo.'
)}`;

export const instagramUrl = `https://instagram.com/${contact.instagram}`;

export const nav = [
  { label: 'Trabalhos', href: '#trabalhos' },
  { label: 'Galeria', href: '#galeria' },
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
// e acrescente um objeto nesta lista. O carrossel se ajusta sozinho.
//
// Durações medidas nos arquivos com ffprobe — não são estimativas.
//
// `audio: true` = o arquivo tem trilha de som e o card mostra o botão de som.
// Ao trocar um vídeo, mantenha o áudio no MP4 (sem -an) e marque `audio: true`.
// ---------------------------------------------------------------------------
export const works = [
  { id: 'reel-03', src: '/videos/03.mp4', poster: '/videos/poster-03.jpg', category: 'Médicos', title: 'Dra. Quisy — 1', duration: '01:15' },
  { id: 'reel-04', src: '/videos/04.mp4', poster: '/videos/poster-04.jpg', category: 'Médicos', title: 'Dra. Quisy — 2', duration: '01:12' },
  { id: 'reel-05', src: '/videos/05.mp4', poster: '/videos/poster-05.jpg', category: 'Marca pessoal', title: 'Hadassa — vídeo 3', duration: '01:24' },
  { id: 'reel-06', src: '/videos/06.mp4', poster: '/videos/poster-06.jpg', category: 'Marca pessoal', title: 'Hadassa — semana 1', duration: '01:09' },
  { id: 'reel-07', src: '/videos/07.mp4', poster: '/videos/poster-07.jpg', category: 'Institucional', title: 'Ferrari Circus está na cidade', duration: '00:23', audio: true },
  { id: 'reel-08', src: '/videos/08.mp4', poster: '/videos/poster-08.jpg', category: 'Médicos', title: 'Dra. Leonardo', duration: '00:47', audio: true },
  { id: 'reel-09', src: '/videos/09.mp4', poster: '/videos/poster-09.jpg', category: 'Médicos', title: 'Dr. Samir — 2', duration: '01:08' },
  { id: 'reel-10', src: '/videos/10.mp4', poster: '/videos/poster-10.jpg', category: 'Barbearia', title: 'Dr. Barbeiro — cada corte tem história', duration: '00:58', audio: true },
  { id: 'reel-11', src: '/videos/11.mp4', poster: '/videos/poster-11.jpg', category: 'Médicos', title: 'Dr. Yan', duration: '00:58' },
  { id: 'reel-12', src: '/videos/12.mp4', poster: '/videos/poster-12.jpg', category: 'Evento', title: 'Evento', duration: '01:59', audio: true },
  { id: 'reel-13', src: '/videos/13.mp4', poster: '/videos/poster-13.jpg', category: 'Médicos', title: 'Dr. Samir — 1', duration: '00:37' },
  { id: 'reel-14', src: '/videos/14.mp4', poster: '/videos/poster-14.jpg', category: 'Institucional', title: 'Arena Finotti', duration: '01:04', audio: true },
  { id: 'reel-02', src: '/videos/02.mp4', poster: '/videos/poster-02.jpg', category: 'Bastidores', title: 'Teste de set — ZVE-10 e 23mm', duration: '00:14', audio: true },
];

export const photos = [
  { src: '/images/galeria/01.jpg', alt: 'Mulher sorrindo de óculos em evento' },
  { src: '/images/galeria/02.jpg', alt: 'Palestrante de camisa branca com microfone no palco' },
  { src: '/images/galeria/03.jpg', alt: 'Mulher com headset durante o evento' },
  { src: '/images/galeria/04.jpg', alt: 'Mulher de tweed olhando para o lado' },
  { src: '/images/galeria/05.jpg', alt: 'Palestrante sentado no palco durante painel' },
  { src: '/images/galeria/06.jpg', alt: 'Mulher sorridente de blazer rosa' },
  { src: '/images/galeria/07.jpg', alt: 'Homem de óculos e camisa vinho sentado' },
  { src: '/images/galeria/08.jpg', alt: 'Homem de óculos laranja sorrindo na varanda' },
  { src: '/images/galeria/09.jpg', alt: 'Palestrante com microfone em preto e branco' },
  { src: '/images/galeria/10.jpg', alt: 'Mulher rindo à mesa do evento' },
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

// Opções do campo "nicho" no formulário de orçamento.
export const niches = [
  'Médicos e saúde',
  'Marca pessoal',
  'Restaurante / Gastronomia',
  'Barbearia / Beleza',
  'Eventos',
  'Institucional / Empresa',
  'Música / Artista',
  'Outro',
];

// ---------------------------------------------------------------------------
// CLIENTES — logos da faixa que rola sob o hero do portfólio.
// Arquivos em public/images/clientes/ (PNG com fundo transparente, já recortados
// nas bordas). A faixa os mostra em branco, esmaecidos, via CSS — por isso não
// importa a cor original do logo. Para adicionar um: salve o PNG transparente
// lá e acrescente uma linha abaixo.
// ---------------------------------------------------------------------------
export const clients = [
  { name: 'Arquë Medicina & Estética', logo: '/images/clientes/arque.png' },
  { name: 'Dr. Leonardo Sardas — Cirurgião da Coluna', logo: '/images/clientes/leonardo-sardas.png' },
  { name: 'Victor Farinha — Endocrinologista', logo: '/images/clientes/victor-farinha.png' },
  { name: 'Quiron Ortopedia', logo: '/images/clientes/quiron.png' },
  { name: 'Dr. Omar Miranda', logo: '/images/clientes/omar-miranda.png' },
  { name: 'Dr. João Vitor Lima — Neurocirurgia', logo: '/images/clientes/dr-joao.png' },
  { name: 'Café com Dr. Rolando Gustavo', logo: '/images/clientes/cafe-dr-rolando-gustavo.png' },
  { name: 'Cliente', logo: '/images/clientes/cr.png' }, // logo com monograma CR — conferir o nome
  { name: 'Cliente', logo: '/images/clientes/bolhas-azuis.png' }, // logo de bolhas azuis — conferir o nome
];

// Filtro de nichos do portfólio. `category` precisa bater com o campo
// `category` dos itens de `works`; nichos sem nenhum vídeo somem sozinhos.
export const workNiches = [
  { label: 'Todos', category: null, icon: 'all' },
  { label: 'Médicos', category: 'Médicos', icon: 'medical' },
  { label: 'Marca pessoal', category: 'Marca pessoal', icon: 'person' },
  { label: 'Barbearia', category: 'Barbearia', icon: 'barber' },
  { label: 'Institucional', category: 'Institucional', icon: 'company' },
  { label: 'Eventos', category: 'Evento', icon: 'event' },
];
