# Israel Bantim — Filmmaker

Landing page de conversão em Vite + React + Tailwind. O objetivo único da página
é levar o visitante ao WhatsApp com um pedido de orçamento.

```bash
npm install
npm run dev
```

Build de produção em `dist/`:

```bash
npm run build
```

## Design system

O visual está escrito em [`.stitch/DESIGN.md`](.stitch/DESIGN.md). Os tokens do
Tailwind em [`tailwind.config.js`](tailwind.config.js) são a tradução direta
desse documento.

O documento está na **versão 2**: a v1 seguia os defaults do `taste-design`
(acento único, zero glow, zero gradiente) e foi publicada no Google Stitch como
o design system "Screening Room Dark" (projeto `12390560987629684225`). O
cliente escolheu a referência de landing page de lançamento, então a v2 passou a
valer — preto profundo, feixes vermelhos, gradientes rosa→laranja. O design
system no Stitch ainda está na v1 e precisa ser republicado se for usado para
gerar novas telas.

| Token | Valor | Papel |
| --- | --- | --- |
| `void` | `#08070A` | canvas — off-black, nunca preto puro |
| `panel` | `#0E0B10` | seções alternadas |
| `card` | `#15101A` | preenchimento de card |
| `raise` | `#1D1622` | hover |
| `ink` | `#FFFFFF` | títulos |
| `mute` | `#A59FAD` | corpo e metadados (7,8:1 sobre `void`) |
| `crimson` | `#FF2D3D` | feixes, numeração |
| `magenta` | `#E5187A` | início dos gradientes |
| `flame` | `#FF7A18` | fim da faixa final |

Tipografia: `Cabinet Grotesk` (display) e `Satoshi` (corpo e rótulos).

Quatro assinaturas visuais estão implementadas: feixes diagonais pulsando no
hero, bloom radial ancorando cada seção, retrato do hero dissolvido por
`mask-image` sem moldura visível, e a faixa final sangrada em gradiente
magenta→laranja com o título em preto.

## Onde mexer no conteúdo

Quase tudo vive em [`src/lib/site.js`](src/lib/site.js): contato, links de
navegação, lista de serviços e a lista de trabalhos.

### Adicionar um trabalho ao portfólio

1. Coloque o arquivo em `public/videos/`.
2. Gere o poster:
   ```bash
   ffmpeg -ss 2 -i public/videos/SEU.mp4 -frames:v 1 -vf scale=540:-2 public/videos/poster-SEU.jpg
   ```
3. Acrescente um objeto em `works` no `site.js`. O grid se reorganiza sozinho —
   o item com `featured: true` ocupa a célula grande.

## Pendências que dependem do Israel

- **Portfólio.** Os dois vídeos atuais são o mesmo reel de teste de equipamento,
  com legenda queimada e marca d'água do TikTok. Precisam ser trocados por peças
  reais de cliente.
- **WhatsApp.** O número herdado do site antigo tem 14 dígitos; celular
  brasileiro tem 13.
- **E-mail.** `contato@israel.com` é placeholder do site antigo.
- **Números.** Nenhuma estatística foi inventada. Se houver dados reais
  (projetos entregues, tempo de estrada, clientes), dá para abrir uma faixa
  para eles.
