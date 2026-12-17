const SERVICOS_PADRAO = [
  // === FEMININOS (22) ===
  {
    genero: "feminino", nome: "Boxeadora", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 120, medioMin: 120, longoMin: 120,
    precoCurto: 50, precoMedio: 70, precoLongo: 90,
    jumboCurtoMin: 120, jumboMedioMin: 120, jumboLongoMin: 120,
    precoJumboCurto: 70, precoJumboMedio: 90, precoJumboLongo: 110
  },
  {
    genero: "feminino", nome: "Nagô", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 180, medioMin: 180, longoMin: 180,
    precoCurto: 70, precoMedio: 90, precoLongo: 120,
    jumboCurtoMin: 180, jumboMedioMin: 180, jumboLongoMin: 180,
    precoJumboCurto: 90, precoJumboMedio: 110, precoJumboLongo: 140
  },
  {
    genero: "feminino", nome: "Twister", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 240, medioMin: 240, longoMin: 240,
    precoCurto: 70, precoMedio: 90, precoLongo: 130,
    jumboCurtoMin: 240, jumboMedioMin: 240, jumboLongoMin: 240,
    precoJumboCurto: 90, precoJumboMedio: 110, precoJumboLongo: 150
  },
  {
    genero: "feminino", nome: "Ponytail", notaMaterial: "Com Jumbo", apenasJumbo: true, semJumboObrigatorio: false,
    curtoMin: 300, medioMin: 300, longoMin: 300,
    precoCurto: 0, precoMedio: 0, precoLongo: 0,
    jumboCurtoMin: 300, jumboMedioMin: 300, jumboLongoMin: 300,
    precoJumboCurto: 120, precoJumboMedio: 140, precoJumboLongo: 160
  },
  {
    genero: "feminino", nome: "Fulani Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 240, medioMin: 300, longoMin: 360,
    precoCurto: 100, precoMedio: 130, precoLongo: 150,
    jumboCurtoMin: 240, jumboMedioMin: 300, jumboLongoMin: 360,
    precoJumboCurto: 200, precoJumboMedio: 260, precoJumboLongo: 300
  },
  {
    genero: "feminino", nome: "Box Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 360, medioMin: 420, longoMin: 480,
    precoCurto: 160, precoMedio: 180, precoLongo: 200,
    jumboCurtoMin: 360, jumboMedioMin: 420, jumboLongoMin: 480,
    precoJumboCurto: 240, precoJumboMedio: 280, precoJumboLongo: 320
  },
  {
    genero: "feminino", nome: "Boho Braids", notaMaterial: "Com Fibra • S/ Jumbo e C/ Jumbo",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 250, precoMedio: 280, precoLongo: 350,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 270, precoJumboMedio: 300, precoJumboLongo: 380
  },
  {
    genero: "feminino", nome: "French Curl", notaMaterial: "Com Fibra • S/ Jumbo e C/ Jumbo",
    curtoMin: 360, medioMin: 360, longoMin: 360,
    precoCurto: 200, precoMedio: 240, precoLongo: 280,
    jumboCurtoMin: 360, jumboMedioMin: 360, jumboLongoMin: 360,
    precoJumboCurto: 240, precoJumboMedio: 260, precoJumboLongo: 320
  },
  {
    genero: "feminino", nome: "Gipsy Braids", notaMaterial: "Com Fibra • S/ Jumbo e C/ Jumbo",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 290, precoMedio: 340, precoLongo: 390,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 320, precoJumboMedio: 370, precoJumboLongo: 420
  },
  {
    genero: "feminino", nome: "Topo", notaMaterial: "Tamanho Único • Simples 40m / Desenhada 1h30",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 40, medioMin: 90, longoMin: 90,
    precoCurto: 30, precoMedio: 50, precoLongo: 50,
    jumboCurtoMin: 40, jumboMedioMin: 90, jumboLongoMin: 90,
    precoJumboCurto: 30, precoJumboMedio: 50, precoJumboLongo: 50
  },
  {
    genero: "feminino", nome: "Lateral", notaMaterial: "Tamanho Único • 40m • R$ 30,00",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 40, medioMin: 40, longoMin: 40,
    precoCurto: 30, precoMedio: 30, precoLongo: 30,
    jumboCurtoMin: 40, jumboMedioMin: 40, jumboLongoMin: 40,
    precoJumboCurto: 30, precoJumboMedio: 30, precoJumboLongo: 30
  },
  {
    genero: "feminino", nome: "Topo Todo", notaMaterial: "Tamanho Único • Simples 50m / Desenhada 2h",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 50, medioMin: 120, longoMin: 120,
    precoCurto: 40, precoMedio: 55, precoLongo: 55,
    jumboCurtoMin: 50, jumboMedioMin: 120, jumboLongoMin: 120,
    precoJumboCurto: 40, precoJumboMedio: 55, precoJumboLongo: 55
  },
  {
    genero: "feminino", nome: "Knotless Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 360, medioMin: 420, longoMin: 480,
    precoCurto: 160, precoMedio: 180, precoLongo: 200,
    jumboCurtoMin: 360, jumboMedioMin: 420, jumboLongoMin: 480,
    precoJumboCurto: 240, precoJumboMedio: 280, precoJumboLongo: 320
  },
  {
    genero: "feminino", nome: "Goddess Braids", notaMaterial: "Com Cacho • S/ Jumbo e C/ Jumbo",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 260, precoMedio: 310, precoLongo: 360,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 290, precoJumboMedio: 340, precoJumboLongo: 390
  },
  {
    genero: "feminino", nome: "Triangle Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 190, precoMedio: 220, precoLongo: 250,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 220, precoJumboMedio: 250, precoJumboLongo: 280
  },
  {
    genero: "feminino", nome: "Tiara", notaMaterial: "Tamanho Único • Simples 1h / Desenhado 2h",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 60, medioMin: 120, longoMin: 120,
    precoCurto: 50, precoMedio: 70, precoLongo: 70,
    jumboCurtoMin: 60, jumboMedioMin: 120, jumboLongoMin: 120,
    precoJumboCurto: 50, precoJumboMedio: 70, precoJumboLongo: 70
  },
  {
    genero: "feminino", nome: "Ghana Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 360, medioMin: 360, longoMin: 360,
    precoCurto: 60, precoMedio: 80, precoLongo: 120,
    jumboCurtoMin: 360, jumboMedioMin: 360, jumboLongoMin: 360,
    precoJumboCurto: 80, precoJumboMedio: 100, precoJumboLongo: 140
  },
  {
    genero: "feminino", nome: "Stitch", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 150, precoMedio: 180, precoLongo: 220,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 200, precoJumboMedio: 230, precoJumboLongo: 270
  },
  {
    genero: "feminino", nome: "Faux Locks", notaMaterial: "Com Fibra • 6h Qualquer Tamanho",
    modoEspecial: "faux_locks",
    curtoMin: 360, medioMin: 360, longoMin: 360,
    precoCurto: 340, precoMedio: 340, precoLongo: 360,
    jumboCurtoMin: 360, jumboMedioMin: 360, jumboLongoMin: 360,
    precoJumboCurto: 360, precoJumboMedio: 360, precoJumboLongo: 360
  },
  {
    genero: "feminino", nome: "Lemonade", notaMaterial: "S/ Jumbo e C/ Jumbo • 8h Qualquer Tamanho",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 200, precoMedio: 240, precoLongo: 300,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 230, precoJumboMedio: 270, precoJumboLongo: 330
  },
  {
    genero: "feminino", nome: "Entrelace com Fibra", notaMaterial: "Com Fibra • Sem Jumbo • 6h Qualquer Tamanho",
    semJumboObrigatorio: true, apenasJumbo: false,
    curtoMin: 360, medioMin: 360, longoMin: 360,
    precoCurto: 260, precoMedio: 320, precoLongo: 380,
    jumboCurtoMin: 360, jumboMedioMin: 360, jumboLongoMin: 360,
    precoJumboCurto: 260, precoJumboMedio: 320, precoJumboLongo: 380
  },
  {
    genero: "feminino", nome: "Crochet Braids com Fibra", notaMaterial: "Com Fibra • Sem Jumbo • 6h Qualquer Tamanho",
    semJumboObrigatorio: true, apenasJumbo: false,
    curtoMin: 360, medioMin: 360, longoMin: 360,
    precoCurto: 230, precoMedio: 270, precoLongo: 330,
    jumboCurtoMin: 360, jumboMedioMin: 360, jumboLongoMin: 360,
    precoJumboCurto: 230, precoJumboMedio: 270, precoJumboLongo: 330
  },

  // === MASCULINOS (14 + 1 TESTE PIX NO FINAL = 15) ===
  {
    genero: "masculino", nome: "Boxeadora", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 120, medioMin: 120, longoMin: 120,
    precoCurto: 45, precoMedio: 65, precoLongo: 85,
    jumboCurtoMin: 120, jumboMedioMin: 120, jumboLongoMin: 120,
    precoJumboCurto: 65, precoJumboMedio: 85, precoJumboLongo: 105
  },
  {
    genero: "masculino", nome: "Nagô", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 180, medioMin: 180, longoMin: 180,
    precoCurto: 50, precoMedio: 70, precoLongo: 120,
    jumboCurtoMin: 180, jumboMedioMin: 180, jumboLongoMin: 180,
    precoJumboCurto: 70, precoJumboMedio: 90, precoJumboLongo: 140
  },
  {
    genero: "masculino", nome: "Twister", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 240, medioMin: 240, longoMin: 240,
    precoCurto: 65, precoMedio: 85, precoLongo: 130,
    jumboCurtoMin: 240, jumboMedioMin: 240, jumboLongoMin: 240,
    precoJumboCurto: 85, precoJumboMedio: 105, precoJumboLongo: 150
  },
  {
    genero: "masculino", nome: "Fulani Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 240, medioMin: 300, longoMin: 360,
    precoCurto: 80, precoMedio: 110, precoLongo: 150,
    jumboCurtoMin: 240, jumboMedioMin: 300, jumboLongoMin: 360,
    precoJumboCurto: 160, precoJumboMedio: 220, precoJumboLongo: 300
  },
  {
    genero: "masculino", nome: "Box Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 360, medioMin: 420, longoMin: 480,
    precoCurto: 140, precoMedio: 160, precoLongo: 200,
    jumboCurtoMin: 360, jumboMedioMin: 420, jumboLongoMin: 480,
    precoJumboCurto: 200, precoJumboMedio: 260, precoJumboLongo: 310
  },
  {
    genero: "masculino", nome: "Boho Braids", notaMaterial: "Com Fibra • S/ Jumbo e C/ Jumbo • 8h Qualquer Tamanho",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 200, precoMedio: 240, precoLongo: 280,
    jumboCurtoMin: 480, jumboMedioMin: 480, longoMin: 480,
    precoJumboCurto: 220, precoJumboMedio: 260, precoJumboLongo: 320
  },
  {
    genero: "masculino", nome: "Topo", notaMaterial: "Tamanho Único • Simples 40m / Desenhada 1h30",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 40, medioMin: 90, longoMin: 90,
    precoCurto: 30, precoMedio: 50, precoLongo: 50,
    jumboCurtoMin: 40, jumboMedioMin: 90, jumboLongoMin: 90,
    precoJumboCurto: 30, precoJumboMedio: 50, precoJumboLongo: 50
  },
  {
    genero: "masculino", nome: "Lateral", notaMaterial: "Tamanho Único • 40m • R$ 30,00",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 40, medioMin: 40, longoMin: 40,
    precoCurto: 30, precoMedio: 30, precoLongo: 30,
    jumboCurtoMin: 40, jumboMedioMin: 40, jumboLongoMin: 40,
    precoJumboCurto: 30, precoJumboMedio: 30, precoJumboLongo: 30
  },
  {
    genero: "masculino", nome: "Topo Todo", notaMaterial: "Tamanho Único • Simples 50m / Desenhada 2h",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 50, medioMin: 120, longoMin: 120,
    precoCurto: 40, precoMedio: 55, precoLongo: 55,
    jumboCurtoMin: 50, jumboMedioMin: 120, jumboLongoMin: 120,
    precoJumboCurto: 40, precoJumboMedio: 55, precoJumboLongo: 55
  },
  {
    genero: "masculino", nome: "Knotless Braids", notaMaterial: "S/ Jumbo e C/ Jumbo",
    curtoMin: 360, medioMin: 420, longoMin: 480,
    precoCurto: 140, precoMedio: 160, precoLongo: 200,
    jumboCurtoMin: 360, jumboMedioMin: 420, jumboLongoMin: 480,
    precoJumboCurto: 200, precoJumboMedio: 260, precoJumboLongo: 310
  },
  {
    genero: "masculino", nome: "Triangle Braids", notaMaterial: "S/ Jumbo e C/ Jumbo • 8h Qualquer Tamanho",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 180, precoMedio: 210, precoLongo: 240,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 210, precoJumboMedio: 240, precoJumboLongo: 270
  },
  {
    genero: "masculino", nome: "Tiara", notaMaterial: "Tamanho Único • Simples 1h / Desenhado 2h",
    tamanhoUnico: true, semJumboObrigatorio: true,
    curtoMin: 60, medioMin: 120, longoMin: 120,
    precoCurto: 50, precoMedio: 70, precoLongo: 70,
    jumboCurtoMin: 60, jumboMedioMin: 120, jumboLongoMin: 120,
    precoJumboCurto: 50, precoJumboMedio: 70, precoJumboLongo: 70
  },
  {
    genero: "masculino", nome: "Ghana Braids", notaMaterial: "S/ Jumbo e C/ Jumbo • 6h Qualquer Tamanho",
    curtoMin: 360, medioMin: 360, longoMin: 360,
    precoCurto: 60, precoMedio: 80, precoLongo: 120,
    jumboCurtoMin: 360, jumboMedioMin: 360, jumboLongoMin: 360,
    precoJumboCurto: 80, precoJumboMedio: 100, precoJumboLongo: 140
  },
  {
    genero: "masculino", nome: "Stitch", notaMaterial: "S/ Jumbo e C/ Jumbo • 8h Qualquer Tamanho",
    curtoMin: 480, medioMin: 480, longoMin: 480,
    precoCurto: 140, precoMedio: 170, precoLongo: 210,
    jumboCurtoMin: 480, jumboMedioMin: 480, jumboLongoMin: 480,
    precoJumboCurto: 190, precoJumboMedio: 220, precoJumboLongo: 260
  },
  {
    genero: "masculino", nome: "Teste Pix", notaMaterial: "Teste Pix • Sem Jumbo",
    semJumboObrigatorio: true,
    curtoMin: 30, medioMin: 30, longoMin: 30,
    precoCurto: 0.05, precoMedio: 0.05, precoLongo: 0.05,
    jumboCurtoMin: 30, jumboMedioMin: 30, jumboLongoMin: 30,
    precoJumboCurto: 0.05, precoJumboMedio: 0.05, precoJumboLongo: 0.05
  }
];

const MODELOS_REMOTOS_BLOQUEADOS = [
  "stitch braids",
  "entrelacamento com fibra",
  "entrelaçamento com fibra"
];

const MASCULINOS_EXCLUIDOS = [
  "gipsy braids",
  "goddess braids",
  "lemonade",
  "entrelacamento com fibra",
  "entrelaçamento com fibra",
  "entrelace",
  "entrelace com fibra",
  "interlace",
  "interlace com fibra",
  "crochet braids com fibra",
  "crochet braids",
  "french curl",
  "faux locks"
];

const MODELOS_VARIAVEIS_SIMPLES_DESENHADO = new Set([
  "topo",
  "topo todo",
  "tiara"
]);

const MODELOS_SEM_ADICIONAL_JUMBO = new Set([
  "entrelace com fibra",
  "entrelacamento com fibra",
  "entrelaçamento com fibra",
  "entrelace",
  "interlace",
  "interlace com fibra",
  "crochet braids com fibra",
  "crochet braids"
]);

function ehModeloSimplesDesenhado(nomeModelo) {
  return MODELOS_VARIAVEIS_SIMPLES_DESENHADO.has(normalizarChaveModelo(nomeModelo));
}

function ehModeloSemAdicionalJumbo(nomeModelo) {
  const chave = normalizarChaveModelo(nomeModelo);
  if (MODELOS_SEM_ADICIONAL_JUMBO.has(chave)) return true;
  return Array.from(MODELOS_SEM_ADICIONAL_JUMBO).some(m => chave.startsWith(m + " "));
}

function resolverArquivoImagemCatalogo(nomeServico, genero = "feminino") {
  const g = genero === "masculino" ? "masculino" : "feminino";
  const chave = normalizarChaveModelo(nomeServico);
  if (g === "feminino" && chave === "stitch") {
    return "modelo-feminino-stich.png";
  }
  if (g === "masculino" && chave === "stitch") {
    return "modelo-masculino-stitch.png";
  }
  const base = `${g}-${nomeServico || "cabelo"}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `modelo-${base || "cabelo"}.png`;
}

function atualizarContadoresAutomaticosCatalogo() {
  const todosValidos = estadoSite.servicos.filter(s => {
    const gen = s.genero || "feminino";
    if (gen === "masculino" && modeloMasculinoExcluido(s.nome)) return false;
    return true;
  });

  const totalFem = todosValidos.filter(s => (s.genero || "feminino") === "feminino").length;
  const totalMasc = todosValidos.filter(s => (s.genero || "feminino") === "masculino").length;

  const btnFem = document.querySelector('.genero-btn[data-genero="feminino"]');
  const btnMasc = document.querySelector('.genero-btn[data-genero="masculino"]');
  if (btnFem) btnFem.textContent = `Modelos Femininos (${totalFem})`;
  if (btnMasc) btnMasc.textContent = `Modelos Masculinos (${totalMasc})`;

  const selGenAgenda = document.getElementById("sel-genero-agenda");
  if (selGenAgenda) {
    const optFem = selGenAgenda.querySelector('option[value="feminino"]');
    const optMasc = selGenAgenda.querySelector('option[value="masculino"]');
    if (optFem) optFem.textContent = `Cabelo Feminino (${totalFem} modelos)`;
    if (optMasc) optMasc.textContent = `Cabelo Masculino (${totalMasc} modelos)`;
  }
}

function injetarEstiloCurvaturaCatalogo() {
  if (document.getElementById("estilo-curvatura-catalogo")) return;
  const style = document.createElement("style");
  style.id = "estilo-curvatura-catalogo";
  style.textContent = `
    .card-media {
      perspective: 780px;
      overflow: hidden;
      border-radius: 14px 14px 0 0;
    }
    .card-media img.foto-modelo-curvada {
      border-radius: 24px / 12px;
      transform-style: preserve-3d;
      animation: girarSuaveProfundidade 8.5s ease-in-out infinite;
    }
    @keyframes girarSuaveProfundidade {
      0%, 100% {
        transform: rotateY(-5deg) scale(1.015);
      }
      50% {
        transform: rotateY(5deg) scale(1.015);
      }
    }
  `;
  document.head.appendChild(style);
}

function escolherNumeroValido(candidatos, fallback) {
  for (const c of candidatos) {
    if (c !== null && c !== undefined && c !== "") {
      const n = Number(c);
      if (Number.isFinite(n)) return n;
    }
  }
  return fallback;
}

function corrigirOrdemPrecosTamanho(curto, medio, longo, fbCurto, fbMedio, fbLongo) {
  let c = Number.isFinite(Number(curto)) ? Number(curto) : Number(fbCurto || 0);
  let m = Number.isFinite(Number(medio)) ? Number(medio) : Number(fbMedio || 0);
  let l = Number.isFinite(Number(longo)) ? Number(longo) : Number(fbLongo || 0);

  if (c === 0.05 && m === 0.05 && l === 0.05) {
    return { curto: 0.05, medio: 0.05, longo: 0.05 };
  }

  const fC = Number(fbCurto || 0);
  const fM = Number(fbMedio || 0);
  const fL = Number(fbLongo || 0);

  if (fC > 0 && fM > 0 && fL > 0 && fC <= fM && fM <= fL) {
    if (c <= 0) c = fC;
    if (m <= 0 || m > l) {
      if (fM >= c && fM <= (l > 0 ? l : fL)) {
        m = fM;
      } else if (l > c) {
        m = Math.round(((c + l) / 2) / 5) * 5;
      } else {
        m = c;
      }
    }
    if (l <= 0 || l < m) {
      if (fL >= m) {
        l = fL;
      } else {
        l = m + Math.max(20, fL - fM);
      }
    }
    if (c > m) {
      c = fC <= m ? fC : m;
    }
  } else {
    if (c > m && m > 0) c = m;
    if (m > l && l > 0) m = l;
    if (c > l && l > 0) c = l;
  }

  return { curto: c, medio: m, longo: l };
}

function normalizarItemPrecos(item, padrao) {
  const fb = padrao || item;
  const ehPonytail = normalizarChaveModelo(item.nome) === "ponytail";
  const travarSemJumbo = ehModeloSemAdicionalJumbo(item.nome);

  if (ehPonytail) {
    item.apenasJumbo = true;
    item.semJumboObrigatorio = false;
    item.notaMaterial = "Com Jumbo";
    item.precoCurto = 0;
    item.precoMedio = 0;
    item.precoLongo = 0;
  } else if (item.tamanhoUnico) {
    const cVal = Number.isFinite(Number(item.precoCurto)) ? Number(item.precoCurto) : Number(fb.precoCurto || 0);
    const mVal = Number.isFinite(Number(item.precoMedio)) ? Number(item.precoMedio) : Number(fb.precoMedio || cVal);
    const lVal = Number.isFinite(Number(item.precoLongo)) ? Number(item.precoLongo) : mVal;
    item.precoCurto = cVal;
    item.precoMedio = mVal;
    item.precoLongo = lVal;
  } else {
    const semOrd = corrigirOrdemPrecosTamanho(
      item.precoCurto,
      item.precoMedio,
      item.precoLongo,
      fb.precoCurto,
      fb.precoMedio,
      fb.precoLongo
    );
    item.precoCurto = semOrd.curto;
    item.precoMedio = semOrd.medio;
    item.precoLongo = semOrd.longo;
  }

  if (travarSemJumbo) {
    item.apenasJumbo = false;
    item.semJumboObrigatorio = true;
    item.jumboCurtoMin = item.curtoMin;
    item.jumboMedioMin = item.medioMin;
    item.jumboLongoMin = item.longoMin;
    item.precoJumboCurto = item.precoCurto;
    item.precoJumboMedio = item.precoMedio;
    item.precoJumboLongo = item.precoLongo;
    return item;
  }

  const comOrd = corrigirOrdemPrecosTamanho(
    item.precoJumboCurto,
    item.precoJumboMedio,
    item.precoJumboLongo,
    fb.precoJumboCurto,
    fb.precoJumboMedio,
    fb.precoJumboLongo
  );
  item.precoJumboCurto = comOrd.curto;
  item.precoJumboMedio = comOrd.medio;
  item.precoJumboLongo = comOrd.longo;

  return item;
}

function normalizarChaveModelo(v) {
  return String(v || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function modeloRemotoBloqueado(nomeModelo) {
  const chave = normalizarChaveModelo(nomeModelo);
  return MODELOS_REMOTOS_BLOQUEADOS.some(bl => chave === bl || chave.startsWith(bl + " "));
}

function modeloMasculinoExcluido(nomeModelo) {
  const chave = normalizarChaveModelo(nomeModelo);
  return MASCULINOS_EXCLUIDOS.some(ex => chave === ex || chave.startsWith(ex + " "));
}

function mesclarServicosComPadrao(servicosRemotos = []) {
  const base = SERVICOS_PADRAO
    .filter(padrao => !(padrao.genero === "masculino" && modeloMasculinoExcluido(padrao.nome)))
    .map(padrao => normalizarItemPrecos({ ...padrao }, padrao));

  if (!Array.isArray(servicosRemotos) || servicosRemotos.length === 0) {
    return base;
  }

  const grupos = new Map();

  servicosRemotos.forEach(rem => {
    if (!rem || typeof rem !== "object") return;
    if (rem.ativo === false) return;

    const nomeBruto = String(rem.nome || rem.servico || "").trim();
    if (!nomeBruto) return;
    if (modeloRemotoBloqueado(nomeBruto)) return;

    const catBruta = String(rem.genero || rem.categoria || "feminino").toLowerCase();
    const genero = catBruta.includes("masc") ? "masculino" : "feminino";

    if (genero === "masculino" && modeloMasculinoExcluido(nomeBruto)) {
      return;
    }

    const chave = `${genero}::${normalizarChaveModelo(nomeBruto)}`;
    if (!grupos.has(chave)) {
      const padraoMatch = base.find(
        b => b.genero === genero && normalizarChaveModelo(b.nome) === normalizarChaveModelo(nomeBruto)
      );
      grupos.set(chave, {
        base: padraoMatch ? { ...padraoMatch } : null,
        nome: padraoMatch ? padraoMatch.nome : nomeBruto,
        genero,
        linhas: []
      });
    }
    grupos.get(chave).linhas.push(rem);
  });

  const resultado = [];

  base.forEach(itemPadrao => {
    const chave = `${itemPadrao.genero}::${normalizarChaveModelo(itemPadrao.nome)}`;
    const grupo = grupos.get(chave);
    if (!grupo || grupo.linhas.length === 0) {
      resultado.push(normalizarItemPrecos(itemPadrao, itemPadrao));
      return;
    }
    grupos.delete(chave);

    const item = { ...itemPadrao };
    let temSemJumbo = false;
    let temComJumbo = false;
    let temSomenteJumbo = false;
    let temSemAdicionalObrigatorio = false;
    let temVariacaoUnica = false;
    const temFauxLocks = item.modoEspecial === "faux_locks" || normalizarChaveModelo(item.nome) === "faux locks";
    const ehPonytail = normalizarChaveModelo(item.nome) === "ponytail";
    const ehModeloVariavel = ehModeloSimplesDesenhado(item.nome);
    const travarSemJumbo = ehModeloSemAdicionalJumbo(item.nome);

    grupo.linhas.forEach(rem => {
      const variacaoNorm = normalizarChaveModelo(rem.variacao || "");
      const tipoMedidaNorm = normalizarChaveModelo(rem.tipo_medida || rem.tipoMedida || "");
      const permiteJumbo = travarSemJumbo
        ? false
        : (rem.permite_jumbo !== undefined ? Boolean(rem.permite_jumbo) : !item.semJumboObrigatorio);

      const cMin = escolherNumeroValido([rem.curto_min, rem.curtoMin], item.curtoMin);
      const mMin = escolherNumeroValido([rem.medio_min, rem.medioMin], item.medioMin);
      const lMin = escolherNumeroValido([rem.longo_min, rem.longoMin], item.longoMin);

      const pCurto = escolherNumeroValido([rem.preco_curto, rem.precoCurto], item.precoCurto);
      const pMedio = escolherNumeroValido([rem.preco_medio, rem.precoMedio], item.precoMedio);
      const pLongo = escolherNumeroValido([rem.preco_longo, rem.precoLongo], item.precoLongo);

      if (ehPonytail) {
        const jCurto = escolherNumeroValido([rem.jumbo_curto_min, rem.jumboCurtoMin, cMin], item.jumboCurtoMin);
        const jMedio = escolherNumeroValido([rem.jumbo_medio_min, rem.jumboMedioMin, mMin], item.jumboMedioMin);
        const jLongo = escolherNumeroValido([rem.jumbo_longo_min, rem.jumboLongoMin, lMin], item.jumboLongoMin);
        const pjCurto = escolherNumeroValido([rem.preco_jumbo_curto, rem.precoJumboCurto, pCurto > 0 ? pCurto : null], item.precoJumboCurto);
        const pjMedio = escolherNumeroValido([rem.preco_jumbo_medio, rem.precoJumboMedio, pMedio > 0 ? pMedio : null], item.precoJumboMedio);
        const pjLongo = escolherNumeroValido([rem.preco_jumbo_longo, rem.precoJumboLongo, pLongo > 0 ? pLongo : null], item.precoJumboLongo);

        if (jCurto > 0) item.jumboCurtoMin = jCurto;
        if (jMedio > 0) item.jumboMedioMin = jMedio;
        if (jLongo > 0) item.jumboLongoMin = jLongo;
        if (pjCurto > 0) item.precoJumboCurto = pjCurto;
        if (pjMedio > 0) item.precoJumboMedio = pjMedio;
        if (pjLongo > 0) item.precoJumboLongo = pjLongo;
        return;
      }

      if (temFauxLocks) {
        item.modoEspecial = "faux_locks";
        if (variacaoNorm.includes("expandido") || variacaoNorm.includes("jumbo")) {
          item.jumboLongoMin = escolherNumeroValido([rem.jumbo_longo_min, rem.jumboLongoMin, lMin], item.jumboLongoMin);
          item.precoJumboLongo = escolherNumeroValido([rem.preco_jumbo_longo, rem.precoJumboLongo, pLongo, pMedio], item.precoJumboLongo);
          item.precoLongo = item.precoJumboLongo;
        } else {
          item.curtoMin = cMin;
          item.medioMin = mMin;
          item.longoMin = lMin;
          item.precoCurto = pCurto;
          item.precoMedio = pMedio;
          if (rem.preco_longo !== undefined || rem.precoLongo !== undefined) {
            item.precoLongo = pLongo;
          }
        }
        return;
      }

      if (ehModeloVariavel || tipoMedidaNorm === "variacao_unica" || item.tamanhoUnico) {
        temVariacaoUnica = true;
        item.tamanhoUnico = true;
        item.semJumboObrigatorio = true;

        if (ehModeloVariavel) {
          const ehDesenhado = variacaoNorm.includes("desenh");
          const ehSimples = variacaoNorm.includes("simples");
          const tempoUnicoLinha = escolherNumeroValido(
            [rem.curto_min, rem.curtoMin, rem.medio_min, rem.medioMin],
            ehDesenhado ? item.medioMin : item.curtoMin
          );
          const precoUnicoLinha = escolherNumeroValido(
            [rem.preco_curto, rem.precoCurto, rem.preco_medio, rem.precoMedio],
            ehDesenhado ? item.precoMedio : item.precoCurto
          );

          if (ehDesenhado && !ehSimples) {
            item.medioMin = tempoUnicoLinha;
            item.longoMin = tempoUnicoLinha;
            item.precoMedio = precoUnicoLinha;
            item.precoLongo = precoUnicoLinha;
          } else {
            item.curtoMin = tempoUnicoLinha;
            item.precoCurto = precoUnicoLinha;
          }
          return;
        }

        if (variacaoNorm.includes("desenh")) {
          item.medioMin = mMin;
          item.longoMin = lMin;
          item.precoMedio = pMedio;
          item.precoLongo = pLongo;
        } else {
          item.curtoMin = cMin;
          item.precoCurto = pCurto;
          if (normalizarChaveModelo(item.nome) === "lateral") {
            item.medioMin = mMin;
            item.longoMin = lMin;
            item.precoMedio = pMedio;
            item.precoLongo = pLongo;
          }
        }
        return;
      }

      const ehSomenteJumbo = !travarSemJumbo && variacaoNorm.includes("somente") && variacaoNorm.includes("jumbo");
      const ehSemAdicionalExtenso =
        travarSemJumbo ||
        variacaoNorm.includes("sem adicional de jumbo") ||
        variacaoNorm.includes("sem adicional jumbo") ||
        variacaoNorm.includes("sem/adicional/jumbo");
      const ehComJumbo =
        !travarSemJumbo &&
        !ehSemAdicionalExtenso &&
        (variacaoNorm === "com jumbo" ||
          variacaoNorm.includes("com adicional") ||
          variacaoNorm.includes("com/adicional/jumbo") ||
          variacaoNorm.includes("c/jumbo") ||
          variacaoNorm.includes("c/ jumbo"));

      if (ehSomenteJumbo) {
        temSomenteJumbo = true;
        item.apenasJumbo = true;
        item.jumboCurtoMin = escolherNumeroValido([rem.jumbo_curto_min, rem.jumboCurtoMin, cMin], item.jumboCurtoMin);
        item.jumboMedioMin = escolherNumeroValido([rem.jumbo_medio_min, rem.jumboMedioMin, mMin], item.jumboMedioMin);
        item.jumboLongoMin = escolherNumeroValido([rem.jumbo_longo_min, rem.jumboLongoMin, lMin], item.jumboLongoMin);
        item.precoJumboCurto = escolherNumeroValido([rem.preco_jumbo_curto, rem.precoJumboCurto, pCurto], item.precoJumboCurto);
        item.precoJumboMedio = escolherNumeroValido([rem.preco_jumbo_medio, rem.precoJumboMedio, pMedio], item.precoJumboMedio);
        item.precoJumboLongo = escolherNumeroValido([rem.preco_jumbo_longo, rem.precoJumboLongo, pLongo], item.precoJumboLongo);
      } else if (ehComJumbo) {
        temComJumbo = true;
        item.jumboCurtoMin = escolherNumeroValido([rem.jumbo_curto_min, rem.jumboCurtoMin, cMin], item.jumboCurtoMin);
        item.jumboMedioMin = escolherNumeroValido([rem.jumbo_medio_min, rem.jumboMedioMin, mMin], item.jumboMedioMin);
        item.jumboLongoMin = escolherNumeroValido([rem.jumbo_longo_min, rem.jumboLongoMin, lMin], item.jumboLongoMin);
        item.precoJumboCurto = escolherNumeroValido([rem.preco_jumbo_curto, rem.precoJumboCurto, pCurto], item.precoJumboCurto);
        item.precoJumboMedio = escolherNumeroValido([rem.preco_jumbo_medio, rem.precoJumboMedio, pMedio], item.precoJumboMedio);
        item.precoJumboLongo = escolherNumeroValido([rem.preco_jumbo_longo, rem.precoJumboLongo, pLongo], item.precoJumboLongo);
      } else {
        temSemJumbo = true;
        if (ehSemAdicionalExtenso || permiteJumbo === false) {
          temSemAdicionalObrigatorio = true;
        }
        item.curtoMin = cMin;
        item.medioMin = mMin;
        item.longoMin = lMin;
        item.precoCurto = pCurto;
        item.precoMedio = pMedio;
        item.precoLongo = pLongo;
        if (!travarSemJumbo) {
          if (rem.preco_jumbo_curto !== undefined || rem.precoJumboCurto !== undefined) {
            item.precoJumboCurto = escolherNumeroValido([rem.preco_jumbo_curto, rem.precoJumboCurto], item.precoJumboCurto);
          }
          if (rem.preco_jumbo_medio !== undefined || rem.precoJumboMedio !== undefined) {
            item.precoJumboMedio = escolherNumeroValido([rem.preco_jumbo_medio, rem.precoJumboMedio], item.precoJumboMedio);
          }
          if (rem.preco_jumbo_longo !== undefined || rem.precoJumboLongo !== undefined) {
            item.precoJumboLongo = escolherNumeroValido([rem.preco_jumbo_longo, rem.precoJumboLongo], item.precoJumboLongo);
          }
        }
      }
    });

    if (ehPonytail) {
      item.apenasJumbo = true;
      item.semJumboObrigatorio = false;
      item.notaMaterial = "Com Jumbo";
      item.precoCurto = 0;
      item.precoMedio = 0;
      item.precoLongo = 0;
    } else if (travarSemJumbo) {
      item.apenasJumbo = false;
      item.semJumboObrigatorio = true;
    } else if (!temVariacaoUnica && !temFauxLocks) {
      if (temSomenteJumbo && !temSemJumbo) {
        item.apenasJumbo = true;
        item.semJumboObrigatorio = false;
      } else if (temSemAdicionalObrigatorio && !temComJumbo) {
        item.semJumboObrigatorio = true;
        item.apenasJumbo = false;
      } else if (temSemJumbo || temComJumbo) {
        item.apenasJumbo = false;
        item.semJumboObrigatorio = false;
      }
    }

    resultado.push(normalizarItemPrecos(item, itemPadrao));
  });

  grupos.forEach(grupo => {
    if (!grupo.linhas || grupo.linhas.length === 0) return;
    const primeira = grupo.linhas[0];
    const tipoMedidaNorm = normalizarChaveModelo(primeira.tipo_medida || primeira.tipoMedida || "");
    const variacaoNorm = normalizarChaveModelo(primeira.variacao || "");
    const ehFaux = normalizarChaveModelo(grupo.nome) === "faux locks";
    const ehPonytailGrupo = normalizarChaveModelo(grupo.nome) === "ponytail";
    const travarSemJumboGrupo = ehModeloSemAdicionalJumbo(grupo.nome);
    const ehUnica = tipoMedidaNorm === "variacao_unica" || ehModeloSimplesDesenhado(grupo.nome);
    const ehSomenteJumbo = !travarSemJumboGrupo && (ehPonytailGrupo || (variacaoNorm.includes("somente") && variacaoNorm.includes("jumbo")));
    const ehSemAdicional =
      !ehPonytailGrupo &&
      (travarSemJumboGrupo ||
        variacaoNorm.includes("sem adicional de jumbo") ||
        variacaoNorm.includes("sem adicional jumbo") ||
        variacaoNorm.includes("sem/adicional/jumbo") ||
        primeira.permite_jumbo === false);

    const novo = {
      genero: grupo.genero,
      nome: grupo.nome,
      notaMaterial: ehPonytailGrupo ? "Com Jumbo" : (primeira.observacao || ""),
      modoEspecial: ehFaux ? "faux_locks" : undefined,
      tamanhoUnico: ehUnica,
      apenasJumbo: ehSomenteJumbo,
      semJumboObrigatorio: ehSemAdicional && !ehSomenteJumbo,
      curtoMin: ehPonytailGrupo ? 300 : escolherNumeroValido([primeira.curto_min, primeira.curtoMin], 120),
      medioMin: ehPonytailGrupo ? 300 : escolherNumeroValido([primeira.medio_min, primeira.medioMin], 180),
      longoMin: ehPonytailGrupo ? 300 : escolherNumeroValido([primeira.longo_min, primeira.longoMin], 240),
      precoCurto: ehPonytailGrupo ? 0 : escolherNumeroValido([primeira.preco_curto, primeira.precoCurto], 0),
      precoMedio: ehPonytailGrupo ? 0 : escolherNumeroValido([primeira.preco_medio, primeira.precoMedio], 0),
      precoLongo: ehPonytailGrupo ? 0 : escolherNumeroValido([primeira.preco_longo, primeira.precoLongo], 0),
      jumboCurtoMin: escolherNumeroValido([primeira.curto_min, primeira.curtoMin], ehPonytailGrupo ? 300 : 120),
      jumboMedioMin: escolherNumeroValido([primeira.medio_min, primeira.medioMin], ehPonytailGrupo ? 300 : 180),
      jumboLongoMin: escolherNumeroValido([primeira.longo_min, primeira.longoMin], ehPonytailGrupo ? 300 : 240),
      precoJumboCurto: escolherNumeroValido([primeira.preco_curto, primeira.precoCurto], ehPonytailGrupo ? 120 : 0),
      precoJumboMedio: escolherNumeroValido([primeira.preco_medio, primeira.precoMedio], ehPonytailGrupo ? 140 : 0),
      precoJumboLongo: escolherNumeroValido([primeira.preco_longo, primeira.precoLongo], ehPonytailGrupo ? 160 : 0)
    };

    grupo.linhas.forEach(rem => {
      const vNorm = normalizarChaveModelo(rem.variacao || "");
      const ehJumboLinha =
        !travarSemJumboGrupo &&
        (ehPonytailGrupo ||
          (!vNorm.includes("sem adicional") &&
            (vNorm === "com jumbo" ||
              vNorm.includes("somente") ||
              vNorm.includes("com adicional") ||
              vNorm.includes("com/adicional/jumbo") ||
              vNorm.includes("expandido") ||
              vNorm.includes("c/jumbo") ||
              vNorm.includes("c/ jumbo"))));

      if (ehJumboLinha) {
        novo.jumboCurtoMin = escolherNumeroValido([rem.curto_min, rem.curtoMin], novo.jumboCurtoMin);
        novo.jumboMedioMin = escolherNumeroValido([rem.medio_min, rem.medioMin], novo.jumboMedioMin);
        novo.jumboLongoMin = escolherNumeroValido([rem.longo_min, rem.longoMin], novo.jumboLongoMin);
        novo.precoJumboCurto = escolherNumeroValido([rem.preco_curto, rem.precoCurto], novo.precoJumboCurto);
        novo.precoJumboMedio = escolherNumeroValido([rem.preco_medio, rem.precoMedio], novo.precoJumboMedio);
        novo.precoJumboLongo = escolherNumeroValido([rem.preco_longo, rem.precoLongo], novo.precoJumboLongo);
      } else {
        novo.curtoMin = escolherNumeroValido([rem.curto_min, rem.curtoMin], novo.curtoMin);
        novo.medioMin = escolherNumeroValido([rem.medio_min, rem.medioMin], novo.medioMin);
        novo.longoMin = escolherNumeroValido([rem.longo_min, rem.longoMin], novo.longoMin);
        novo.precoCurto = escolherNumeroValido([rem.preco_curto, rem.precoCurto], novo.precoCurto);
        novo.precoMedio = escolherNumeroValido([rem.preco_medio, rem.precoMedio], novo.precoMedio);
        novo.precoLongo = escolherNumeroValido([rem.preco_longo, rem.precoLongo], novo.precoLongo);
      }
    });

    resultado.push(normalizarItemPrecos(novo, novo));
  });

  return resultado;
}

function renderizarBlocosPrecoCard(srv, idxGlobal) {
  if (srv.modoEspecial === "faux_locks") {
    return `
      <div class="bloco-jumbo-cat">Faux Locks (Com Fibra — clique para agendar):</div>
      <div class="precos-mini precos-equilibrados" style="grid-template-columns: 1fr 1fr;">
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'medio', 'sem_jumbo')">Tamanho Médio (${formatarDuracaoTexto(srv.medioMin)})<br/>${formatarMoeda(srv.precoMedio)}</button>
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'longo', 'com_jumbo')">Expandido C/ Jumbo (${formatarDuracaoTexto(srv.jumboLongoMin)})<br/>${formatarMoeda(srv.precoJumboLongo)}</button>
      </div>
    `;
  }

  if (srv.tamanhoUnico) {
    const nomeLower = srv.nome.toLowerCase();
    if (nomeLower === "lateral") {
      return `
        <div class="bloco-jumbo-cat">Tamanho Único • Sem Jumbo (clique para agendar):</div>
        <div class="precos-mini precos-equilibrados" style="grid-template-columns: 1fr;">
          <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'curto', 'sem_jumbo')">Tamanho Único (${formatarDuracaoTexto(srv.curtoMin)})<br/>${formatarMoeda(srv.precoCurto)}</button>
        </div>
      `;
    }
    const labelDesenhado = nomeLower === "tiara" ? "Desenhado" : "Desenhada";
    return `
      <div class="bloco-jumbo-cat">Tamanho Único • Sem Jumbo (clique para agendar):</div>
      <div class="precos-mini precos-equilibrados" style="grid-template-columns: 1fr 1fr;">
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'curto', 'sem_jumbo')">Simples (${formatarDuracaoTexto(srv.curtoMin)})<br/>${formatarMoeda(srv.precoCurto)}</button>
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'medio', 'sem_jumbo')">${labelDesenhado} (${formatarDuracaoTexto(srv.medioMin)})<br/>${formatarMoeda(srv.precoMedio)}</button>
      </div>
    `;
  }

  if (srv.apenasJumbo) {
    return `
      <div class="bloco-jumbo-cat">Com Jumbo (clique para agendar):</div>
      <div class="precos-mini">
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'curto', 'com_jumbo')">Curto (${formatarDuracaoTexto(srv.jumboCurtoMin)})<br/>${formatarMoeda(srv.precoJumboCurto)}</button>
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'medio', 'com_jumbo')">Médio (${formatarDuracaoTexto(srv.jumboMedioMin)})<br/>${formatarMoeda(srv.precoJumboMedio)}</button>
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'longo', 'com_jumbo')">Longo (${formatarDuracaoTexto(srv.jumboLongoMin)})<br/>${formatarMoeda(srv.precoJumboLongo)}</button>
      </div>
    `;
  }

  if (srv.semJumboObrigatorio || ehModeloSemAdicionalJumbo(srv.nome)) {
    return `
      <div class="bloco-jumbo-cat">Sem Jumbo (clique para agendar):</div>
      <div class="precos-mini">
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'curto', 'sem_jumbo')">Curto (${formatarDuracaoTexto(srv.curtoMin)})<br/>${formatarMoeda(srv.precoCurto)}</button>
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'medio', 'sem_jumbo')">Médio (${formatarDuracaoTexto(srv.medioMin)})<br/>${formatarMoeda(srv.precoMedio)}</button>
        <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'longo', 'sem_jumbo')">Longo (${formatarDuracaoTexto(srv.longoMin)})<br/>${formatarMoeda(srv.precoLongo)}</button>
      </div>
    `;
  }

  return `
    <div class="bloco-jumbo-cat">Sem Jumbo (clique para agendar):</div>
    <div class="precos-mini">
      <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'curto', 'sem_jumbo')">Curto (${formatarDuracaoTexto(srv.curtoMin)})<br/>${formatarMoeda(srv.precoCurto)}</button>
      <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'medio', 'sem_jumbo')">Médio (${formatarDuracaoTexto(srv.medioMin)})<br/>${formatarMoeda(srv.precoMedio)}</button>
      <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'longo', 'sem_jumbo')">Longo (${formatarDuracaoTexto(srv.longoMin)})<br/>${formatarMoeda(srv.precoLongo)}</button>
    </div>

    <div class="bloco-jumbo-cat">Com Jumbo (clique para agendar):</div>
    <div class="precos-mini">
      <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'curto', 'com_jumbo')">Curto (${formatarDuracaoTexto(srv.jumboCurtoMin)})<br/>${formatarMoeda(srv.precoJumboCurto)}</button>
      <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'medio', 'com_jumbo')">Médio (${formatarDuracaoTexto(srv.jumboMedioMin)})<br/>${formatarMoeda(srv.precoJumboMedio)}</button>
      <button type="button" class="tag-preco" onclick="escolherOpcaoDireta(${idxGlobal}, 'longo', 'com_jumbo')">Longo (${formatarDuracaoTexto(srv.jumboLongoMin)})<br/>${formatarMoeda(srv.precoJumboLongo)}</button>
    </div>
  `;
}

function renderizarCatalogo() {
  atualizarContadoresAutomaticosCatalogo();
  injetarEstiloCurvaturaCatalogo();
  const grid = document.getElementById("grid-catalogo");
  if (!grid) return;

  const itensFiltrados = estadoSite.servicos
    .map((srv, idxGlobal) => ({ srv, idxGlobal }))
    .filter(item => {
      const gen = item.srv.genero || "feminino";
      if (gen !== generoCatalogoAtivo) return false;
      if (gen === "masculino" && modeloMasculinoExcluido(item.srv.nome)) return false;
      return true;
    });

  const markup = itensFiltrados.map(({ srv, idxGlobal }) => {
    const genero = srv.genero === "masculino" ? "masculino" : "feminino";
    const rotuloGenero = genero === "masculino" ? "Masculino" : "Feminino";
    const arquivoImg = resolverArquivoImagemCatalogo(srv.nome, genero);
    const linhaEspecificacao = montarLinhaEspecificacaoCard(srv);
    const nota90Html = possuiLimite90Divisoes(srv.nome)
      ? `<div class="nota-90-card">cabelo até 90 divisões qualquer tamanho</div>`
      : "";

    return `
      <article class="card-modelo">
        <div class="card-media">
          ${esbocoSvgMarkup(srv.nome, `${rotuloGenero} • Curto / Médio / Longo`)}
          <img class="foto-modelo-curvada" src="${arquivoImg}" alt="Modelo ${srv.nome} ${rotuloGenero}" loading="eager" decoding="async" onload="ajustarEnquadramentoAutomatico(this)" onerror="this.style.display='none'" />
        </div>
        <div class="card-modelo-body">
          <div class="card-modelo-topo">
            <h3>${srv.nome}</h3>
            <div class="tempo-modelo">${linhaEspecificacao}</div>
            ${nota90Html}

            ${renderizarBlocosPrecoCard(srv, idxGlobal)}
          </div>

          <button class="btn btn-ouro-glitter" style="width:100%;margin-top:4px;padding:8px 12px;font-size:0.84rem;" onclick="escolherServicoParaAgendar(${idxGlobal})">
            Escolher este cabelo
          </button>
        </div>
      </article>
    `;
  }).join("");

  if (grid.innerHTML !== markup) {
    grid.innerHTML = markup;
  }
}
