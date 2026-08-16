# Design System: Israel Bantim — Filmmaker

> **Versão 2 — direção do cliente.** A v1 seguia os defaults do `taste-design`
> (acento único, zero glow, zero gradiente, sem cards iguais). O Israel escolheu
> a referência de landing page de lançamento: preto profundo, feixes de luz
> vermelhos, botões em gradiente rosa com bloom e faixa final magenta→laranja.
> Este documento passa a valer sobre aqueles defaults. Onde há conflito, a
> preferência do cliente ganha — está anotado em cada ponto.

## 1. Atmosfera

Preto de sala escura cortado por luz vermelha de palco. A página tem energia de
lançamento: contraste alto, calor, urgência controlada. A leitura desce em
blocos largos, cada um com uma ideia e um caminho para o WhatsApp.

- **Densidade: 5** — blocos generosos, uma ideia por dobra.
- **Variância: 6** — o hero é assimétrico; o resto aceita simetria quando o
  conteúdo é comparativo (os três perfis de dor).
- **Movimento: 7** — revelações em cascata, feixes que respiram, bloom lento.

## 2. Paleta

- **Void** (`#08070A`) — canvas principal. Off-black, nunca `#000000`.
- **Panel** (`#0E0B10`) — seções alternadas.
- **Card** (`#15101A`) — preenchimento de card.
- **Raise** (`#1D1622`) — hover.
- **Ink** (`#FFFFFF`) — títulos.
- **Mute** (`#A59FAD`) — corpo e metadados. 7,8:1 sobre Void.
- **Crimson** (`#FF2D3D`) — feixes, numeração, destaque sólido.
- **Magenta** (`#E5187A`) — início dos gradientes.
- **Flame** (`#FF7A18`) — fim da faixa final.
- **Hair** (`rgba(255,255,255,0.08)`) — divisórias.
- **Glow border** (`rgba(255,45,61,0.30)`) — borda dos cards.

Gradientes fixos: `hot-pill` (botões), `hot-band` (faixa final), `hot-text`
(palavra destacada). *Diverge da v1, que proibia segundo matiz e gradiente.*

## 3. Tipografia

- **Display:** `Cabinet Grotesk` 700/800, tracking `-0.03em`, escala em `clamp()`.
- **Corpo:** `Satoshi` 400/500, entrelinha `1.7`, medida máxima `60ch`.
- **Rótulo:** Satoshi 700, caixa alta, tracking `0.22em`, `0.6875rem`.

Uma palavra por título recebe `.hot` (gradiente magenta→vermelho). Nunca o
título inteiro — o gradiente marca a promessa, não decora.

## 4. Assinaturas visuais

1. **Feixes diagonais.** Quatro faixas verticais rotacionadas 24° atravessam o
   hero, com opacidade pulsando em 6s. Sempre dentro de `overflow-hidden`.
2. **Bloom.** Círculos de 400–620px com `blur(110px)` em crimson/magenta a 10–25%
   de opacidade, ancorando cada seção.
3. **Retrato com máscara radial.** A foto do hero dissolve nas bordas via
   `mask-image`, sem retângulo visível — o Israel emerge do preto.
4. **Faixa final sangrada.** A seção de contato é o gradiente magenta→laranja
   ocupando a largura toda, com o título em preto e caixa alta.

## 5. Componentes

- **Botão primário:** pílula (`rounded-full`), fundo `hot-pill`, sombra
  `0 10px 34px -8px rgba(229,24,122,0.55)`, sobe 1px no hover e desce 1px no
  `:active`. *A v1 proibia glow; a referência pede.*
- **Botão claro:** usado só sobre a faixa gradiente — fundo Void, texto branco.
- **Botão contorno:** borda glow, preenche com Raise no hover.
- **Card:** `rounded-3xl`, fundo Card, borda glow 1px. No hover sobe 4px, a borda
  vai a 60% e ganha `shadow-cell`.
- **Célula de vídeo:** 9:16, o quadro fica parado e só a imagem escala 1.04.
  Categoria em pílula gradiente, duração à direita.
- **Alvos de toque:** mínimo 44px, sem exceção.

## 6. Layout

- Container `1240px`, calhas `clamp(1.25rem, 5vw, 4rem)`.
- Hero em 12 colunas: texto 1–6, retrato 7–12.
- Perfis de dor em três colunas iguais — *a v1 proibia; a referência é
  literalmente isso e o conteúdo é comparativo, então vale.*
- Trabalhos em `1.45fr / 1fr`, com a peça principal maior.
- Tudo colapsa para coluna única abaixo de `768px`.
- Overflow horizontal em qualquer largura é falha crítica.

## 7. Movimento

- Mola: `stiffness: 100, damping: 20`.
- Cascata de 70ms entre filhos, disparada uma vez na entrada.
- Loops perpétuos apenas em: ponto de REC, feixes, chip flutuante do hero.
- Só `transform` e `opacity`. Nunca `top`, `left`, `width`, `height`.
- Grão fixo a 5% em `overlay`, nunca repinta no scroll.
- Tudo desligado sob `prefers-reduced-motion: reduce`.

## 8. Integridade de conteúdo

**Continua valendo integralmente da v1.** Nenhum número inventado: contagem de
projetos, anos de estrada, taxa de satisfação, prêmios ou visualizações só
entram se vierem do Israel. Depoimentos e nomes de cliente, só reais e
autorizados. Cada peça do portfólio é rotulada pelo que ela é de fato.

## 9. Proibido

- Emoji.
- `Inter` e serifas genéricas.
- Preto puro `#000000` como fundo de página.
- Um terceiro matiz fora do eixo magenta→vermelho→laranja.
- Gradiente no título inteiro.
- Cursor customizado.
- Elementos sobrepostos fora dos overlays intencionais de mídia.
- "Role para explorar", chevron pulando, seta de scroll.
- Estatística inventada ou painel "NÚMEROS".
- Nome genérico de placeholder.
- Clichê de copy de IA: "Eleve", "Transforme sua visão", "Experiência única",
  "Sem igual".
