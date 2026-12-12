# Guia de estilo de vídeo: Prism × Dark Room

Documento para a equipe de audiovisual. Define a estética, a linguagem de câmera, a luz, o som e a montagem dos vídeos das duas marcas, e traz prompts prontos para geração com IA (Google Flow / Veo, Runway, Kling, Sora) ou para briefing de filmagem real.

**Fonte de verdade da marca:** o manual em `public/assets/brand/manual/prism-dark-room-brand-manual-pt.pdf` (e `-en.pdf`), versão web em `/brand-manual`. Cores em `src/lib/brandTokens.ts`. Se este guia e o manual divergirem, vale o manual.

**Arquivos de logo (só para composição em pós):**

| Peça | Arquivo |
|---|---|
| Símbolo master Prism | `public/assets/brand/prism-symbol.svg` |
| Monograma P | `public/assets/brand/prism-monogram-p.svg` |
| Logo Dark Room (porta entreaberta) | `public/assets/brand/dark-room-logo.svg` |
| Três estados da porta | `public/assets/brand/originals/dark-room-logo-states.svg` |

📌 Nenhum modelo de vídeo gera logo fiel. Todo prompt abaixo pede cena sem texto e sem logo; marca, título e legenda entram na pós (After Effects, Premiere, DaVinci, Remotion ou HyperFrames) a partir dos SVGs.

---

## 1. Regras que valem para os dois mundos

**Arquitetura.** A Prism é o estúdio-mãe (software, dados, design). A Dark Room é a divisão de jogos e experimentos. As duas usam as mesmas cinco cores, em lados opostos da luz: a Prism mostra a fita viva sobre marfim; a Dark Room esconde a fita e só acende um ponto por vez.

**Segregação.** Vídeo da Dark Room nunca mostra o símbolo Prism, o monograma P nem a fita de cinco cores. A única ligação é a chancela em texto no cartão final: `Dark Room · Um Estúdio Prism` (en: `Dark Room · A Prism Studio`). Vídeo da Prism pode citar a Dark Room como produto do catálogo, mas a transição entre os dois mundos segue a lógica do portal (luz apaga, porta abre), nunca uma mistura de paletas no mesmo quadro.

**A fita.** Ordem fixa, da esquerda para a direita, 20% cada, sem degradê entre faixas:

| Faixa | Hex | Pantone | Função |
|---|---|---|---|
| Prism Cyan | `#01ABE8` | 299 C | link, dado técnico, controle ativo |
| Citrus Olive | `#AEB932` | 382 C | entregue, publicado, estável |
| Solar Yellow | `#F4E412` | 108 C | beta, aviso, em desenvolvimento |
| Warm Orange | `#E97635` | 1585 C | versão, data, hardware |
| Intense Magenta | `#DA0082` | Process Magenta | ação decisiva, lançamento, portal Dark Room |

Cor marca função. Num vídeo, a faixa que aparece em destaque diz o que está acontecendo: oliva quando algo foi entregue, laranja quando aparece uma versão ou data, magenta só no momento de ação (chamada final, lançamento).

**Chapado.** O site inteiro é chapado e o vídeo segue a mesma regra: sem degradê de cor, sem glow, sem bloom, sem lens flare, sem neon, sem desfoque decorativo de fundo (bokeh). Profundidade de campo rasa só quando o objeto pede, nunca como efeito de "premium". A única textura é o grão, fino e de média zero, embutido na imagem (grão de película ou ruído de sensor), nunca uma camada de poeira ou arranhão por cima.

**Tipografia na pós.** Geist 700 em caixa-alta nos títulos (tracking +0,04em na Prism, −0,01em na Dark Room); Geist 400 no corpo; JetBrains Mono em caixa-alta, tracking 0,08em, para códigos (`DR-001`), versões (`v1.1.0`), hex e rótulos. Nenhuma outra família.

**Proibido nos dois mundos:** roxo neon genérico, cidade cyberpunk, holograma azul, partículas de "tecnologia", mão robótica, rede neural brilhante, globo de dados, creme com serifa e terracota, anime, câmera tremendo sem motivo, transições de "glitch" de banco de efeitos, emoji na tela, locução de comercial de banco.

---

## 2. Prism: bíblia visual

**Ideia em uma frase.** Um laboratório óptico em papel algodão: tudo é claro, plano, organizado, e a cor aparece como etiqueta.

**Piso e cenário.** Fundo infinito (cyc) ou mesa coberta de papel em Marfim Vintage `#F2ECE1`. Nunca branco puro. Painéis e cartões em `#EAE3D6` (rebaixado) e `#F6F2EB` (elevado), separados só pela diferença de tom, sem contorno. Objetos de cena: cartões de etiqueta no formato da etiqueta de VHS com a fita de cinco faixas impressa no topo, papel 350–600 g sem revestimento, baixo-relevo seco, tinta preta em passe único, aparelhos (iPhone, MacBook) com a interface do produto rodando.

**Texto na tela.** Tinta Gráfica `#0D0F13` nos títulos, Ardósia `#1F232B` no corpo, Chumbo `#4A515E` em legendas e rótulos. Cor viva da fita nunca como texto sobre marfim: para texto colorido use as tintas `#005F85` (ciano), `#545C10` (oliva), `#6B5E00` (amarelo), `#963D0A` (laranja), `#A3005F` (magenta).

**Luz.** Luz do dia difusa, fonte grande e suave (janela ou softbox 4×4 com difusão), temperatura 5000–5600 K, contraste baixo (relação key/fill perto de 2:1). Sombras curtas e macias. Nenhum reflexo especular forte, nenhum feixe volumétrico, nenhuma fumaça. O único "feixe" da marca é o traço cinza `#8F9397` do símbolo, que entra pela esquerda; em cena ele pode ser um fio, uma linha impressa ou uma régua, nunca um raio de luz brilhante.

**A refração.** O prisma da marca separa a luz em cinco faixas discretas. Em vídeo, a fita aparece como cinco faixas chapadas lado a lado (papel impresso, gel recortado, tela), nunca como arco-íris contínuo de prisma real. Se usar um prisma de vidro físico em cena, a projeção precisa ser recortada em cinco faixas na pós.

**Câmera.** Tripé ou slider. Movimentos lineares e lentos (dolly in, travelling lateral, top-down descendo), sem handheld. Composições frontais e simétricas, muito ar, objeto centrado ou no terço esquerdo com espaço à direita para texto. Lentes 35 mm, 50 mm e macro 100 mm; diafragma f/4 a f/8 para manter o objeto inteiro nítido. 24 fps, obturador 180°.

**Movimento gráfico.** Curvas de easing do site: `power2.out` para entradas suaves, `expo.out` para revelações, `power3.inOut` para portas. Texto entra por máscara de baixo para cima ou por corte seco; nada de escala elástica nem rotação. A transição assinatura é a **varredura da fita**: cinco faixas verticais atravessam a tela da esquerda para a direita, na ordem ciano → magenta, 2 quadros de defasagem entre faixas, e revelam o plano seguinte.

**Montagem.** Ritmo calmo e preciso. Planos de 2–4 s no institucional, 1–2 s no anúncio. Cortes secos no tempo da música. Telas de produto em tela cheia sobre marfim, com a interface real, sem moldura de aparelho flutuando em 3D.

**Som.** Ambiente eletrônico limpo, poucas notas, piano ou sintetizador analógico suave, tempo 80–100 BPM. Foley seco e próximo: papel deslizando, clique de tecla, toque em vidro de tela. Sem riser épico, sem "whoosh" genérico. Locução (se houver) em tom de conversa, frase curta, sem jargão: fala com o cliente final, como a Apple fala.

**Cartão final Prism.** Fundo `#F2ECE1`, símbolo master centralizado (acima de 120 px de altura em 1080p) ou lockup horizontal (P + filete vertical de 1 px a 60% + PRISM em Geist 700), respiro de 1X (largura da base do prisma) nos quatro lados, URL em JetBrains Mono `#4A515E` abaixo.

---

## 3. Dark Room: bíblia visual

**Ideia em uma frase.** Uma câmara escura de revelação dentro de um porão de colecionador de fitas: preto, metal acetinado, uma luz de segurança e uma porta entreaberta.

**Piso e cenário.** Preto Fita Magnética `#090A0C` como fundo; preto absoluto `#000` só no vão da porta e em tela de terminal. Superfícies em Carvão `#141820` e Grafite `#1A1C1F`. Materiais: metal escovado, chapas riscadas, plástico preto fosco de VCR, carcaças de fita VHS, cartucho de console, cabos, monitor CRT desligado, bancada de revelação, bandejas, prendedores. Nada de neon, nada de LED RGB de setup gamer.

**Texto na tela.** Escala metálica: `#F0F0F2` títulos, `#DADADA` corpo, `#8F9397` rótulos. Texto colorido só com as tintas claras: `#6EC2E1`, `#C4CA86`, `#E7DF76`, `#E2A888`, `#DA6DAE`. Sem sombra colorida no texto.

**Cor.** O espectro aparece velado, escuro, como luz que vazou: Abyssal Cyan `#083B52`, Corrosive Olive `#3A3F0E`, Tarnished Amber `#5C4E08`, Burnt Oxide Orange `#52240D`, Coagulated Magenta `#4A012B`. Esses tons pintam halos, fundos e reflexos. A cor viva da fita aparece **só em ponto focal**: o núcleo de um LED, o botão de ação, a lâmpada da luz de segurança. Um ponto vivo por quadro, no máximo dois.

**Luz.** Chave baixa (low-key), 3200–4000 K. A fonte motivada principal é a **luz de segurança** da câmara escura, puxada para Coagulated Magenta (`#4A012B` no ambiente, núcleo da lâmpada em `#DA0082`). Fontes secundárias: o brilho de um CRT, um LED de status, a fresta da porta. Contraste alto (6:1 ou mais), sombra dura e projetada (a marca usa sombra sem desfoque, `4px 4px 0 #000`). Nada de fumaça colorida, nada de raio volumétrico.

**A porta.** O logo é uma porta em três estados: fechada (espera, arquivo trancado), entreaberta (estado padrão da marca, fresta vertical de luz) e aberta a 180° (lançamento, sessão ativa). Todo vídeo da Dark Room usa a porta como gramática: abre fechado, termina entreaberto ou aberto. A travessia canônica do site: luz apaga → logo surge com a porta fechada → porta gira de 0° a 180° → dolly pelo vão preto → o preto vira Preto Fita Magnética e a cena seguinte começa.

**Câmera.** Mais física que a Prism: handheld contido (peso de ombro, sem tremor artificial), travellings lentos rentes a superfícies, close extremo em textura (grão de fita, risco de metal, rosca de parafuso). Lentes 24 mm e 35 mm para espaço, 100 mm macro para objeto. Diafragma aberto (f/1.8–f/2.8) aceito aqui porque o escuro pede. 24 fps; 12 fps com shutter longo em momentos de memória ou falha.

**Textura de fita.** Permitida em trechos marcados como "gravação" (inserts de gameplay, telas de LimboOS, arquivo): passar o material por VHS real ou por emulação discreta (instabilidade de cor no croma, rolagem vertical rara, ruído de cabeça na base do quadro, timestamp em JetBrains Mono). Fora desses trechos, a imagem é limpa com grão de película. Sem scanline permanente sobre tudo, sem "VHS filter" de app.

**Movimento gráfico.** Cortes secos e mais duros. Títulos com régua horizontal acima (`dr-rule`), cantos retos, etiquetas de fita com faixa `#DADADA` e código em mono preto (`DR-001 · MOBILE`). Entradas em `power4.out` (pesadas) ou por corte. Carimbo `ENTERING` / `ENTRANDO` e `LEAVING` / `SAINDO` em `#8F9397` nas travessias (~1,45 s).

**Montagem.** Silêncio e espera antes do impacto. Planos longos (4–8 s) nas aberturas, cortes rápidos (6–12 quadros) no clímax. Tela preta como respiro entre blocos.

**Som.** Mecânica analógica: VCR engolindo a fita, cabeça girando, relé, interruptor de luz, porta de metal rangendo baixo, zumbido de transformador da luz de segurança, chiado de fita (tape hiss) baixo, drone grave. Música: sintetizador escuro, industrial lento, ou trilha de chiptune distorcida passada por fita. Sem jumpscare de volume.

**Cartão final Dark Room.** Fundo `#090A0C`, logo Dark Room com a porta entreaberta (ou aberta em vídeo de lançamento), respiro mínimo igual à largura do D, código de catálogo em mono `#8F9397`. Chancela opcional em texto pequeno: `Dark Room · Um Estúdio Prism`. Nenhuma cor da fita perto do logo.

---

## 4. Prompts

Cada bloco tem: o objetivo, a duração e os formatos, o prompt mestre em inglês (os modelos de vídeo respondem melhor em inglês), a decupagem plano a plano e o negativo. Para gerar em IA, cole o prompt mestre seguido de **um** plano da decupagem por vez e mantenha o negativo em todas as gerações. Para filmagem real, a decupagem vira a ordem do dia.

### Trava de estilo (anexar ao fim de qualquer prompt)

**Prism:**

```text
Style lock: flat editorial product film, vintage ivory paper world #F2ECE1, matte uncoated cotton paper surfaces, soft diffuse daylight 5600K, low contrast, no gradients, no glow, no lens flare, no bokeh, fine film grain only, five discrete flat color bands in fixed order cyan #01ABE8, olive #AEB932, yellow #F4E412, orange #E97635, magenta #DA0082, locked-off or slow linear camera, symmetrical frontal composition, generous negative space, no text, no logos, no people's faces unless specified.
```

**Dark Room:**

```text
Style lock: low-key analog darkroom chamber, magnetic tape black #090A0C, brushed and scratched satin metal, matte black plastic, darkroom safelight veiled in deep coagulated magenta #4A012B as the motivated key light, single vivid point of color at most per frame, hard shadows, high contrast, fine 16mm film grain, no neon, no RGB gamer lights, no purple haze, no volumetric beams, no cyberpunk city, no holograms, no text, no logos.
```

### Negativo comum

```text
Negative: purple neon, cyberpunk city, holograms, glowing particles, lens flare, light leaks, rainbow gradient, continuous spectrum, glassmorphism, blur background, bokeh, smoke, robots, AI brain, data globe, stock-footage office, people pointing at screens, handshake, cream and terracotta serif aesthetic, anime, cartoon, watermark, text, captions, logos, brand names.
```

---

### 4.1 Prism · Institucional ("quem somos")

**Objetivo.** Apresentar a Prism como estúdio que faz software para celular, desktop e web, com cuidado de designer. Público: cliente final e possíveis parceiros. Tom: calmo, seguro, sem pressa.
**Duração.** 60–90 s. **Formatos.** 16:9 master; recortes 9:16 e 1:1.
**Estrutura.** Luz entra → prisma separa a luz → cada faixa vira um produto → assinatura.

**Prompt mestre:**

```text
A calm institutional brand film for a small software design studio called Prism. The whole world is made of vintage ivory paper (#F2ECE1): a seamless paper cyclorama, matte cotton cards, a clean wooden-free tabletop covered in ivory paper. A thin grey line (#8F9397) enters from the left edge of frame like a printed beam and meets a precise flat triangular prism cut from thick paper. On the right side of the prism, five flat discrete color bands appear side by side in strict order: cyan #01ABE8, olive #AEB932, yellow #F4E412, orange #E97635, magenta #DA0082, printed on paper strips, perfectly straight, no gradient between them. Each band slides out to become a VHS-style paper label card with a five-band stripe printed along its top edge, resting next to an iPhone or a MacBook showing a clean app interface. Soft diffuse daylight, low contrast, short soft shadows, slow linear dolly and top-down moves on a slider, symmetrical frontal framing, wide negative space on the right for later typography, 24fps, fine film grain, editorial and quiet, Dieter Rams era Braun product photography sensibility.
```

**Decupagem:**

| # | Plano | Duração | Notas |
|---|---|---|---|
| 1 | Plano geral do cyc marfim vazio. Uma linha cinza impressa entra pela esquerda. | 4 s | Silêncio + uma nota de piano |
| 2 | Top-down: a linha encontra o prisma de papel; as cinco faixas surgem uma a uma, da esquerda para a direita. | 5 s | Foley de papel deslizando a cada faixa |
| 3 | Macro na faixa ciano; ela desliza e vira uma etiqueta de VHS ao lado de um iPhone com o Lumen aberto. | 6 s | Texto em pós: MOBILE APPS |
| 4 | Mesma lógica com laranja e um MacBook rodando o Prism Translate na barra de menus. | 6 s | Texto: DESKTOP SOFTWARE |
| 5 | Oliva e um navegador com o Cartograph. | 6 s | Texto: WEB APPS |
| 6 | Mãos (sem rosto) organizando as etiquetas numa grade, top-down. | 6 s | Ritmo um pouco mais rápido |
| 7 | As cinco etiquetas alinhadas formam a fita completa; dolly out lento. | 5 s | |
| 8 | Varredura da fita → cartão final Prism. | 4 s | Lockup + URL |

**Locução sugerida (pt):** "A gente faz software que cabe no seu dia. No celular, no computador, no navegador. Cada coisa no seu lugar, e cada cor dizendo o que faz. Prism." (en: "We make software that fits your day. On your phone, your computer, your browser. Everything in its place, every color doing a job. Prism.")

---

### 4.2 Prism · Corporativo (B2B, proposta, apresentação a parceiro)

**Objetivo.** Vídeo de apoio a proposta comercial ou case. Mostra processo, entrega e confiabilidade. Regra do manual: peças B2B são monocromáticas sobre marfim, com acento pontual em `--ink-cyan` (`#005F85`), **sem magenta**.
**Duração.** 45–120 s. **Formatos.** 16:9 (apresentação), 1:1 (LinkedIn).
**Estrutura.** Problema do cliente em uma frase → processo em três etapas visuais → entrega (selo oliva) → contato.

**Prompt mestre:**

```text
A precise corporate process film for a software studio, presented as a sequence of tabletop scenes on vintage ivory paper (#F2ECE1). Monochrome palette of ivory, warm grey and graphic ink black (#0D0F13), with a single small accent of deep cyan ink (#005F85) and, only at the end, one olive status dot (#AEB932). Scenes: a stack of uncoated cotton paper documents being squared by hands; a printed wireframe sheet placed next to a laptop that shows the same screen built in code; a paper kanban of small label cards moving from left to right; a single olive indicator dot printed on a card marked as delivered. Soft even daylight, almost shadowless, locked-off top-down camera and slow lateral slider moves, crisp focus at f/8, clean macro detail of paper fibre and keyboard keys, no people's faces, quiet and trustworthy, 24fps, fine grain.
```

**Decupagem:**

| # | Plano | Duração | Notas |
|---|---|---|---|
| 1 | Top-down: mãos alinham uma pilha de papéis marfim. | 4 s | Texto: o problema do cliente em uma linha |
| 2 | Folha de wireframe ao lado do laptop com a mesma tela pronta. | 6 s | Rótulo mono: 01 · DESIGN |
| 3 | Close no teclado e na tela com código; travelling lateral. | 5 s | 02 · BUILD |
| 4 | Kanban de papel: cartões andam da esquerda para a direita. | 6 s | 03 · SHIP |
| 5 | Cartão com o selo oliva e a versão em mono laranja-tinta (`#963D0A`). | 4 s | `v1.0.0 · PUBLICADO` |
| 6 | Números do case (se houver) em Geist 700 sobre marfim, um por plano. | 3 s cada | Só dado verificável |
| 7 | Cartão final Prism com e-mail de contato. | 4 s | Sem magenta |

Se o case citar um projeto da Dark Room, mostrar apenas o nome e o código (`DR-001`) em texto, com a chancela `Dark Room · Um Estúdio Prism`, sem imagem do logo da porta sobre marfim (o manual proíbe inverter o logo para fundo claro).

---

### 4.3 Prism · Anúncio (produto, redes, pré-roll)

**Objetivo.** Vender um produto Prism específico (Lumen, RPGYM, Cartograph, Prism Translate) em 15–30 s. Gancho visual nos primeiros 2 s.
**Duração.** 6 s (bumper), 15 s, 30 s. **Formatos.** 9:16 primeiro, depois 1:1 e 16:9.
**Estrutura.** Gancho (a faixa da função entra) → o produto resolvendo uma coisa → CTA com a cor primária.

**Prompt mestre (exemplo: Lumen, app de rotina e sono):**

```text
A fast, clean vertical 9:16 product ad on a vintage ivory paper set (#F2ECE1). Opening: a single flat cyan (#01ABE8) paper band snaps into frame from the left and stops exactly at center, crisp hard cut. An iPhone lies flat on ivory paper, top-down, showing a calm daily routine app with focus blocks and a sleep journal; a hand taps once, the screen changes, cut on the tap. Second beat: the phone stands upright on a small ivory paper plinth, slow push-in, soft daylight, low contrast, short soft shadow. Final beat: the five flat color bands in strict order cyan, olive, yellow, orange, magenta sweep left to right across the frame as a wipe and reveal an empty ivory background for the end card. Snappy editorial rhythm, 24fps, fine grain, no gradients, no glow, no reflections on the screen.
```

**Decupagem 15 s:**

| Tempo | Plano | Texto em pós |
|---|---|---|
| 0,0–1,5 s | Faixa ciano entra e trava no centro | Pergunta curta (ex.: DORMIU BEM?) |
| 1,5–6 s | Top-down, toque no iPhone, tela muda no corte | Benefício em uma linha |
| 6–11 s | Celular em pé, push-in | Segundo benefício |
| 11–13 s | Varredura da fita | |
| 13–15 s | Cartão final: monograma P, nome do produto, selo da loja | CTA em botão ciano com texto `#0D0F13` |

Para trocar de produto, mude a cena do aparelho e a faixa de abertura segundo a função: ciano para ferramenta e dado (Cartograph, Translate), oliva quando o anúncio é sobre algo recém-lançado e estável, laranja quando o gancho é uma versão nova.

---

### 4.4 Dark Room · Institucional ("o que é a Dark Room")

**Objetivo.** Apresentar a divisão de jogos e experimentos: LimboOS, Route 1 Kit, Pokéwalker Companion, VidelBOT. Público: comunidade gamer, RPG de mesa, modding. Tom: misterioso, artesanal, de quem guarda coisas.
**Duração.** 60–90 s. **Formatos.** 16:9 master; 9:16.
**Estrutura.** Luz apaga → porta → câmara de maturação → catálogo como fitas numa prateleira → porta entreaberta.

**Prompt mestre:**

```text
An atmospheric institutional film for an underground game and experiments studio called Dark Room. The space is a photographic darkroom hidden inside a basement archive of a tape collector: magnetic tape black walls (#090A0C), charcoal metal shelving (#141820), scratched brushed steel, matte black VCRs, rows of black VHS cases with plain light grey (#DADADA) spine labels, developing trays, clothes pegs, a dormant CRT monitor. The only key light is a darkroom safelight, veiled deep coagulated magenta (#4A012B) in the room with a small vivid magenta (#DA0082) bulb core visible in frame. A heavy dark metal door stands slightly ajar, its vertical gap pure black. Slow restrained handheld camera with shoulder weight, slow tracking shots close to surfaces, extreme macro on tape grain and metal scratches, hard shadows, high contrast, fine 16mm film grain, 24fps, quiet and patient, no neon, no RGB, no smoke.
```

**Decupagem:**

| # | Plano | Duração | Notas |
|---|---|---|---|
| 1 | Tela preta. Som de interruptor. A luz de segurança acende devagar. | 4 s | Zumbido do transformador |
| 2 | Plano geral da câmara; porta de metal fechada ao fundo. | 5 s | Carimbo ENTRANDO em `#8F9397` |
| 3 | A porta abre de fechada para entreaberta; o vão é preto absoluto. | 5 s | Rangido metálico baixo |
| 4 | Dolly pelo vão; preto total; corta para a câmara de maturação. | 4 s | O preto vira `#090A0C` |
| 5 | Travelling lento por uma prateleira de fitas; macro na lombada `DR-001`. | 6 s | LED oliva aceso ao lado (publicado) |
| 6 | Insert "gravação": tela do LimboOS num CRT, passada por VHS. | 6 s | Timestamp mono |
| 7 | Macro: cartão SD sendo encaixado num Nintendo DSi sobre bancada (Route 1 Kit). | 5 s | Foley de clique |
| 8 | Lombada `DR-003` com LED amarelo (em desenvolvimento). | 4 s | |
| 9 | Plano final: porta entreaberta, fresta de luz. | 4 s | Cartão final DR |

**Locução sugerida (pt):** "Aqui embaixo a gente guarda o que ainda está revelando. Jogos, ferramentas, coisas para quem joga de verdade. Algumas já saíram. Outras ainda estão no banho. Dark Room." (en: "Down here we keep what's still developing. Games, tools, things for people who really play. Some are out. Some are still in the bath. Dark Room.")

---

### 4.5 Dark Room · Corporativo (imprensa, parceiro, publisher, B2B)

**Objetivo.** Versão sóbria para press kit, pitch a publisher ou parceiro. O manual indica a **variante metálica** do logo (rampa `#F0F0F2` → `#1A1C1F`) para embalagem, imprensa e apresentação B2B. Menos horror, mais objeto de coleção.
**Duração.** 45–90 s. **Formatos.** 16:9.
**Estrutura.** Objeto (Big Box VHS) → catálogo em etiquetas → números e status → contato com chancela.

**Prompt mestre:**

```text
A restrained, premium press film for an independent game label, shot like a collector's product catalogue in a dark studio. A black VHS big box sleeve (190 x 105 x 30 mm) in magnetic tape black (#090A0C) with satin silver hot-stamped details rests on a charcoal (#141820) surface. Hard single key light from the side at 3800K, crisp hard shadow cast to the lower right, no fill, deep blacks that are not crushed, satin metal highlights (#F0F0F2 to #8F9397). Slow motion-control turntable rotation, slow lateral slider passes, macro on the embossed silver and on the coded spine. A row of tape cases with light grey (#DADADA) spine strips and small status LEDs, olive (#AEB932) and yellow (#F4E412) cores only. No safelight magenta here except one tiny bulb in the far background. Precise, collectible, quiet, 24fps, fine grain, no neon, no smoke.
```

**Decupagem:**

| # | Plano | Duração | Notas |
|---|---|---|---|
| 1 | Big Box gira na mesa giratória, luz lateral dura. | 6 s | |
| 2 | Macro no hot stamping prata e na lombada codificada. | 4 s | |
| 3 | Fileira de fitas com LEDs; travelling lateral. | 6 s | Cada fita recebe etiqueta em pós: código + tipo |
| 4 | Telas de cada projeto em CRT, cortes de 2 s. | 8 s | Sem efeito VHS forte |
| 5 | Dados (usuários, downloads, servidores) em Geist sobre `#090A0C`. | 3 s cada | Só número verificável |
| 6 | Logo metálico, porta entreaberta. Chancela `Dark Room · Um Estúdio Prism`. | 5 s | Contato em mono |

---

### 4.6 Dark Room · Anúncio (lançamento, trailer, update)

**Objetivo.** Lançar ou atualizar um título do catálogo (ex.: LimboOS 1.1 no Android). O manual indica, para lançamentos e capas de vídeo, fundo Preto Magnético com chamada em Intense Magenta e a porta em estado aberto.
**Duração.** 6 s, 15 s, 30 s, trailer de 60 s. **Formatos.** 9:16 primeiro, 16:9.
**Estrutura.** Escuro → falha/sinal → o produto em ação → porta abre totalmente → magenta só no CTA.

**Prompt mestre (exemplo: LimboOS, sistema operacional diegético para RPG de mesa e ARGs):**

```text
A tense vertical 9:16 launch teaser in an analog darkroom. Total darkness, then a dormant CRT monitor flickers on in a magnetic tape black room (#090A0C); its screen shows a fictional retro operating system boot sequence in monospaced light grey text, the image recorded through worn VHS tape with chroma instability and a thin head-switching noise band at the bottom of frame. Cut to a hand holding a smartphone in the dark, its screen lit with the same retro interface, the only light on the hand's knuckles. Cut to a heavy metal door swinging fully open to 180 degrees, the gap behind it pure black, camera dollies through the gap into black. Darkroom safelight ambience veiled in deep coagulated magenta (#4A012B), one vivid magenta point (#DA0082) only on the final frame. Hard cuts, high contrast, hard shadows, fine 16mm grain, 24fps, slow then sudden rhythm, no neon, no RGB, no smoke, no glitch-effect presets.
```

**Decupagem 15 s:**

| Tempo | Plano | Texto em pós |
|---|---|---|
| 0–2 s | Preto. Som de VCR engolindo a fita. | |
| 2–5 s | CRT acende, boot do LimboOS via VHS | `DR-001` em mono |
| 5–9 s | Mão com o celular no escuro, a interface iluminando os dedos | Benefício em uma linha |
| 9–12 s | Porta abre a 180°, dolly pelo vão | Carimbo ENTRANDO |
| 12–15 s | Cartão final: logo com porta aberta, nome do produto, versão em mono | CTA: botão magenta `#DA0082` com texto `#FFFFFF` |

Variação para update (não lançamento): porta entreaberta no final em vez de aberta, LED oliva no lugar do botão magenta, versão em laranja-tinta claro `#E2A888`.

---

## 5. Referências visuais

As referências servem de direção, não de cópia. Ao lado de cada uma está o que pegar e o que deixar.

### Prism

**[Rams (2018), de Gary Hustwit](https://www.hustwit.com/rams)**, fotografia de Luke Geissbühler e trilha de Brian Eno ([ficha na Wikipédia](https://en.wikipedia.org/wiki/Rams_(2018_film)), [crítica na Fast Company](https://www.fastcompany.com/90246965/dieter-rams-wants-silicon-valley-to-stop)). Pegar: enquadramento calmo e frontal, objetos tratados com respeito, a trilha minimalista como padrão de som do institucional. Deixar: o tom de documentário biográfico.

**Os bastidores do filme do MacBook Neo e do Mac mini em massinha, da Apple** ([PetaPixel](https://petapixel.com/2026/04/24/how-apple-filmed-its-flashy-macbook-neo-video-using-handmade-props/), [Famous Campaigns](https://www.famouscampaigns.com/2026/04/apple-shows-the-handmade-craft-behind-macbook-neo-launch-film/), [Creative Bloq](https://www.creativebloq.com/design/advertising/nope-the-new-apple-ad-isnt-ai-and-theres-a-bts-video-to-prove-it)). Pegar: efeito prático feito à mão (papel, recorte, objeto real) no lugar de CGI genérico; é a melhor referência para as faixas de papel da fita. Deixar: a paleta saturada e o ritmo de comercial grande.

**Filmes da Nothing** ([FutureDeluxe para o Phone (3)](https://lbbonline.com/news/Design-Meets-Interaction-in-FutureDeluxes-Films-for-Nothing-Phone-3), [Post Office Studios para o Phone (2a) Plus](https://stashmedia.tv/post-office-studios-conjures-scale-and-drama-for-the-nothing-2a-phone), [Yonick Studio, spec do Phone (3a) Pro](https://www.stashmedia.tv/?p=111511)). Pegar: produto mostrado por detalhe e ritmo seco, composição austera, revelação adiada. Deixar: o branco puro e a tipografia pontilhada da Nothing.

**Teenage Engineering** ([página de imprensa](https://teenage.engineering/press/teenageengineering), [spec de Lee Yoonha na Stash](https://www.stashmedia.tv/?p=107758)). Pegar: cor como etiqueta funcional sobre fundo neutro, objeto pequeno tratado como peça de design, humor seco. Deixar: o laranja e o cinza de marca da TE.

**Fotografia de produto da Braun dos anos 1960–70** (pesquisa de imagem: "Braun Dieter Rams product photography"). Pegar: fundo chapado, luz difusa, sombra curta, objeto inteiro em foco.

### Dark Room

**Luz de segurança de câmara escura** ([Safelight na Wikipédia](https://en.wikipedia.org/wiki/Safelight), [guia de iluminação de câmara escura da Kodak, PDF](https://www.kodak.com/content/products-brochures/Film/KODAK-A-Guide-to-Darkroom-Illumination-K-4.pdf)). Pegar: a luz motivada única, que só deixa ver o necessário. A marca troca o vermelho tradicional pelo Coagulated Magenta.

**Backrooms, de Kane Parsons (Kane Pixels)** ([Wikipédia](https://www.wikipedia.com/wiki/Kane_Pixels), [entrevista de montagem na Boris FX](https://borisfx.com/blog/aotc/art-of-the-cut-backrooms/), [crítica da BFI](https://www.bfi.org.uk/sight-and-sound/reviews/backrooms-kane-parsons-turns-internet-mythology-into-unsettling-inventive-horror)). Pegar: material digital passado por fita VHS real em vez de filtro, câmera com peso de corpo, espera longa antes do evento. Deixar: o amarelo de escritório e o horror de criatura.

**Signalis, trailers** ([GameSpot](https://www.gamespot.com/articles/new-signalis-gameplay-trailer-is-a-spooky-dive-into-cosmic-terror/1100-6508209/), [Escapist](https://www.escapistmagazine.com/signalis-gameplay-trailer-retrotech-survival-horror-ps1-humble-games/)). Pegar: tela de sistema com texto críptico como elemento de narrativa (serve direto para o LimboOS), cor reduzida, CRT como moldura. Deixar: o traço de anime e o vermelho dominante.

**Inscryption, trailer de revelação** ([Kotaku](https://kotaku.com/inscryption-is-the-next-game-from-pony-island-creator-d-1844687165), [GamingBolt](https://gamingbolt.com/inscryption-overview-trailer-discusses-mechanics-breaks-the-4th-wall)). Pegar: mistura de gameplay com trecho de found footage de camcorder, a quebra de quarta parede como gancho (combina com ARG e RPG de mesa). Deixar: a cabana de madeira e o horror explícito.

**Horror analógico em geral** ([Backstage, o que o gênero ensina sobre filmagem](https://www.backstage.com/magazine/article/analog-horror-explained-examples-78326/)). Pegar: a mídia como linguagem (fita, timestamp, ruído de cabeça). Usar só nos trechos marcados como gravação.

**Grão.** A textura do site foi medida a partir da referência indieground.net (só 17% dos pixels sem desvio, de −3 a +8 níveis). No vídeo, buscar grão de película 16 mm fino, com a mesma sensação: presente, sem sujeira.

---

## 6. Checklist antes de entregar

Cada peça passa por estas verificações antes de sair:

1. As cinco faixas aparecem na ordem ciano, oliva, amarelo, laranja, magenta, da esquerda para a direita, sem degradê entre elas.
2. Vídeo da Dark Room não mostra símbolo Prism, monograma P nem a fita de cinco cores; a Prism aparece só na chancela em texto.
3. Fundo da Prism é `#F2ECE1` (nunca branco); fundo da Dark Room é `#090A0C` (preto absoluto só no vão da porta e em terminal).
4. Nenhum texto em cor viva da fita sobre marfim; texto colorido usa as tintas `--ink-*`.
5. Na Dark Room, no máximo um ou dois pontos de cor viva por quadro.
6. Nenhum glow, bloom, lens flare, neon, fumaça ou bokeh decorativo.
7. Títulos em Geist 700 caixa-alta, códigos e versões em JetBrains Mono.
8. Peça B2B da Prism sem magenta.
9. Logo vindo dos SVGs oficiais, nunca gerado por IA, com o respiro do manual.
10. Legendas em en e pt-BR quando houver fala; locução sem jargão técnico.
