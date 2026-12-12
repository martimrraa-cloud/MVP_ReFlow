// 3 Vendedores (cada um com 5 produtos, totalizando 15 anúncios no sistema)
const vendedores = [
  {
    id: 1,
    nome: "Mariana Costa",
    utilizador: "@marianacosta",
    localizacao: "Lisboa",
    avaliacao: "4.9 (31 avaliações)",
    contaUrl: "https://marketplace-demo.pt/perfil/marianacosta"
  },
  {
    id: 2,
    nome: "Tiago Almeida",
    utilizador: "@talmeida",
    localizacao: "Porto",
    avaliacao: "4.8 (19 avaliações)",
    contaUrl: "https://marketplace-demo.pt/perfil/talmeida"
  },
  {
    id: 3,
    nome: "Beatriz Ferreira",
    utilizador: "@biaferreira",
    localizacao: "Coimbra",
    avaliacao: "5.0 (24 avaliações)",
    contaUrl: "https://marketplace-demo.pt/perfil/biaferreira"
  }
];

// 3 ONGs fictícias
const ongs = [
  {
    id: 1,
    nome: "Centro Social do Bairro Alto",
    zona: "Lisboa",
    foco: "Vestuário, calçado e têxteis-lar"
  },
  {
    id: 2,
    nome: "Associação Mãos Solidárias",
    zona: "Porto",
    foco: "Mobiliário, casa e eletrodomésticos"
  },
  {
    id: 3,
    nome: "Banco de Recursos Estudantis",
    zona: "Coimbra",
    foco: "Livros técnicos, material escolar e equipamento"
  }
];

// Gera um conjunto de 3 fotografias distintas por produto para a galeria da demo
function gerarGaleriaProduto(categoria, marca, estadoConservacao, cor1, cor2) {
  const vistas = [
    {
      etiqueta: `${categoria} — Vista Geral`,
      sub: marca,
      c1: cor1,
      c2: cor2
    },
    {
      etiqueta: "Detalhe e Acabamento",
      sub: `Estado: ${estadoConservacao}`,
      c1: cor2,
      c2: "#1e293b"
    },
    {
      etiqueta: "Perspetiva Adicional",
      sub: "Fotografia do anúncio",
      c1: "#0f766e",
      c2: cor1
    }
  ];

  return vistas.map((v, idx) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240" viewBox="0 0 420 240">
      <defs>
        <linearGradient id="g${idx}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${v.c1}"/>
          <stop offset="100%" stop-color="${v.c2}"/>
        </linearGradient>
      </defs>
      <rect width="420" height="240" fill="url(#g${idx})"/>
      <circle cx="360" cy="42" r="68" fill="rgba(255,255,255,0.10)"/>
      <rect x="20" y="164" width="215" height="52" rx="7" fill="rgba(255,255,255,0.93)"/>
      <text x="32" y="186" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0f172a">${v.etiqueta}</text>
      <text x="32" y="204" font-family="system-ui, sans-serif" font-size="11" fill="#475569">${v.sub} · Foto ${idx + 1} de 3</text>
    </svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  });
}

// 15 anúncios fictícios distribuídos pelos 3 vendedores (cada um com várias fotos)
const estadoInicialArtigos = [
  // --- VENDEDOR 1: Mariana Costa (5 artigos) ---
  {
    id: 1,
    vendedorId: 1,
    titulo: "Casaco impermeável acolchoado",
    descricao: "Azul-marinho, tamanho M. Pouco uso, fechos e costuras em excelente estado.",
    categoria: "Vestuário",
    marca: "Quechua",
    tamanho: "M",
    estadoConservacao: "Muito bom",
    preco: "22,00 €",
    pesoKg: 1.1,
    gostos: 9,
    visualizacoes: 74,
    diasPublicado: 54,
    fotos: gerarGaleriaProduto("Vestuário", "Quechua", "Muito bom", "#1e3a5f", "#2b5876"),
    estado: "a_venda", // "a_venda" | "parado" | "pendente_ong" | "aceite"
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 2,
    vendedorId: 1,
    titulo: "Conjunto de 3 camisolas de malha",
    descricao: "Cores neutras (cinza, bege e verde-escuro), tamanho S.",
    categoria: "Vestuário",
    marca: "Mango",
    tamanho: "S",
    estadoConservacao: "Muito bom",
    preco: "19,00 €",
    pesoKg: 1.0,
    gostos: 11,
    visualizacoes: 82,
    diasPublicado: 46,
    fotos: gerarGaleriaProduto("Vestuário", "Mango", "Muito bom", "#14532d", "#166534"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 3,
    vendedorId: 1,
    titulo: "Edredão de casal meia-estação",
    descricao: "220x240 cm, enchimento hipoalergénico, lavado em lavandaria.",
    categoria: "Têxteis-lar",
    marca: "Zara Home",
    tamanho: "220 x 240 cm",
    estadoConservacao: "Muito bom",
    preco: "25,00 €",
    pesoKg: 2.3,
    gostos: 8,
    visualizacoes: 67,
    diasPublicado: 39,
    fotos: gerarGaleriaProduto("Têxteis-lar", "Zara Home", "Muito bom", "#0369a1", "#0284c7"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 4,
    vendedorId: 1,
    titulo: "Ténis de corrida amortecidos",
    descricao: "Tamanho 39, usados apenas em passadeira interior.",
    categoria: "Calçado",
    marca: "Asics",
    tamanho: "39",
    estadoConservacao: "Como novo",
    preco: "30,00 €",
    pesoKg: 0.7,
    gostos: 10,
    visualizacoes: 79,
    diasPublicado: 33,
    fotos: gerarGaleriaProduto("Calçado", "Asics", "Como novo", "#0d9488", "#14b8a6"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 5,
    vendedorId: 1,
    titulo: "Candeeiro de secretária articulado",
    descricao: "Metal preto mate, braço ajustável, inclui lâmpada LED de luz neutra.",
    categoria: "Casa",
    marca: "JYSK",
    tamanho: "Único",
    estadoConservacao: "Como novo",
    preco: "12,00 €",
    pesoKg: 1.4,
    gostos: 4,
    visualizacoes: 39,
    diasPublicado: 18,
    fotos: gerarGaleriaProduto("Casa", "JYSK", "Como novo", "#334155", "#475569"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },

  // --- VENDEDOR 2: Tiago Almeida (5 artigos) ---
  {
    id: 6,
    vendedorId: 2,
    titulo: "Secretária de estudo em pinho maciço",
    descricao: "Medidas 120x60 cm com duas gavetas laterais funcionais. Entrego desmontada.",
    categoria: "Mobiliário",
    marca: "IKEA",
    tamanho: "120 x 60 cm",
    estadoConservacao: "Bom",
    preco: "35,00 €",
    pesoKg: 14.5,
    gostos: 12,
    visualizacoes: 118,
    diasPublicado: 52,
    fotos: gerarGaleriaProduto("Mobiliário", "IKEA", "Bom", "#78350f", "#92400e"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 7,
    vendedorId: 2,
    titulo: "Cadeira de escritório ergonómica",
    descricao: "Apoio lombar em rede respirável e regulação de altura a funcionar.",
    categoria: "Mobiliário",
    marca: "Staples",
    tamanho: "Padrão",
    estadoConservacao: "Bom",
    preco: "45,00 €",
    pesoKg: 11.0,
    gostos: 18,
    visualizacoes: 142,
    diasPublicado: 44,
    fotos: gerarGaleriaProduto("Mobiliário", "Staples", "Bom", "#1f2937", "#374151"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 8,
    vendedorId: 2,
    titulo: "Torradeira inox de 2 ranhuras",
    descricao: "Funciona perfeitamente, bandeja de migalhas removível.",
    categoria: "Eletrodomésticos",
    marca: "Moulinex",
    tamanho: "2 fatias",
    estadoConservacao: "Bom",
    preco: "14,00 €",
    pesoKg: 1.6,
    gostos: 3,
    visualizacoes: 29,
    diasPublicado: 37,
    fotos: gerarGaleriaProduto("Eletrodomésticos", "Moulinex", "Bom", "#4b5563", "#6b7280"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 9,
    vendedorId: 2,
    titulo: "Estante metálica modular de 4 prateleiras",
    descricao: "Fácil de montar, ideal para arrumos ou livros. Cor branca.",
    categoria: "Mobiliário",
    marca: "Leroy Merlin",
    tamanho: "150 x 75 x 30 cm",
    estadoConservacao: "Bom",
    preco: "18,00 €",
    pesoKg: 6.5,
    gostos: 7,
    visualizacoes: 53,
    diasPublicado: 24,
    fotos: gerarGaleriaProduto("Mobiliário", "Leroy Merlin", "Bom", "#374151", "#4b5563"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 10,
    vendedorId: 2,
    titulo: "Botas de pele castanhas",
    descricao: "Número 42, sola com pouco desgaste. Hidratadas regularmente.",
    categoria: "Calçado",
    marca: "Rockport",
    tamanho: "42",
    estadoConservacao: "Bom",
    preco: "28,00 €",
    pesoKg: 1.3,
    gostos: 7,
    visualizacoes: 61,
    diasPublicado: 15,
    fotos: gerarGaleriaProduto("Calçado", "Rockport", "Bom", "#7c2d12", "#9a3412"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },

  // --- VENDEDOR 3: Beatriz Ferreira (5 artigos) ---
  {
    id: 11,
    vendedorId: 3,
    titulo: "Lote de 4 manuais de Economia e Gestão",
    descricao: "Edições universitárias em português. Alguns apontamentos a lápis num dos volumes.",
    categoria: "Livros",
    marca: "Escolar Editora",
    tamanho: "4 volumes",
    estadoConservacao: "Bom",
    preco: "16,00 €",
    pesoKg: 3.2,
    gostos: 5,
    visualizacoes: 43,
    diasPublicado: 58,
    fotos: gerarGaleriaProduto("Livros", "Escolar Editora", "Bom", "#065f46", "#047857"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 12,
    vendedorId: 3,
    titulo: "Calculadora gráfica científica",
    descricao: "Modelo aceite nos exames nacionais, com tampa protetora e cabo.",
    categoria: "Material Escolar",
    marca: "Texas Instruments",
    tamanho: "TI-84 Plus",
    estadoConservacao: "Muito bom",
    preco: "50,00 €",
    pesoKg: 0.4,
    gostos: 15,
    visualizacoes: 110,
    diasPublicado: 45,
    fotos: gerarGaleriaProduto("Material Escolar", "Texas Instruments", "Muito bom", "#1d4ed8", "#2563eb"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 13,
    vendedorId: 3,
    titulo: "Monitor 24 polegadas Full HD",
    descricao: "Entradas HDMI e VGA, sem píxeis mortos. Inclui cabo de alimentação.",
    categoria: "Equipamento",
    marca: "LG",
    tamanho: "24 polegadas",
    estadoConservacao: "Muito bom",
    preco: "55,00 €",
    pesoKg: 3.8,
    gostos: 21,
    visualizacoes: 164,
    diasPublicado: 36,
    fotos: gerarGaleriaProduto("Equipamento", "LG", "Muito bom", "#1e293b", "#0f172a"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 14,
    vendedorId: 3,
    titulo: "Coleção de 6 romances clássicos",
    descricao: "Edições de bolso em bom estado de conservação.",
    categoria: "Livros",
    marca: "Relógio D'Água",
    tamanho: "6 livros",
    estadoConservacao: "Muito bom",
    preco: "15,00 €",
    pesoKg: 1.9,
    gostos: 6,
    visualizacoes: 48,
    diasPublicado: 21,
    fotos: gerarGaleriaProduto("Livros", "Relógio D'Água", "Muito bom", "#047857", "#10b981"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  },
  {
    id: 15,
    vendedorId: 3,
    titulo: "Mochila técnica 30L para caminhada",
    descricao: "Com capa de chuva integrada e apoio lombar ventilado. Sem rasgos.",
    categoria: "Desporto",
    marca: "Forclaz",
    tamanho: "30 L",
    estadoConservacao: "Muito bom",
    preco: "20,00 €",
    pesoKg: 0.9,
    gostos: 14,
    visualizacoes: 95,
    diasPublicado: 12,
    fotos: gerarGaleriaProduto("Desporto", "Forclaz", "Muito bom", "#0f766e", "#115e59"),
    estado: "a_venda",
    paraTodasOngs: false,
    ongId: null,
    ongsRecusadas: [],
    codigoEnvio: null
  }
];

let artigos = JSON.parse(JSON.stringify(estadoInicialArtigos));

// Simula passagem do tempo (+30 dias): anúncios com mais de 60 dias ficam parados
function simularPassagemTempo(diasAvancar = 30) {
  artigos.forEach(artigo => {
    if (artigo.estado === "a_venda" || artigo.estado === "parado") {
      artigo.diasPublicado += diasAvancar;
      if (artigo.diasPublicado > 60 && artigo.estado === "a_venda") {
        artigo.estado = "parado";
      }
    }
  });
}

// Encaminha doação: se escolher uma ONG vai só para essa; se não escolher, é apresentado a todas
function submeterDoacao(artigoId, ongIdOpcional) {
  const artigo = artigos.find(a => a.id === artigoId);
  if (!artigo || artigo.estado !== "parado") return null;

  if (ongIdOpcional) {
    const ongEscolhida = ongs.find(o => o.id === Number(ongIdOpcional));
    if (!ongEscolhida) return null;

    artigo.estado = "pendente_ong";
    artigo.paraTodasOngs = false;
    artigo.ongId = ongEscolhida.id;
    return { modo: "especifica", ong: ongEscolhida };
  } else {
    // Se todas as ONGs já tinham recusado antes, limpa o histórico para voltar a apresentar a todas
    if (artigo.ongsRecusadas.length >= ongs.length) {
      artigo.ongsRecusadas = [];
    }
    artigo.estado = "pendente_ong";
    artigo.paraTodasOngs = true;
    artigo.ongId = null;
    return { modo: "todas", ong: null };
  }
}

// ONG aceita ou recusa a doação (recebe o ID da ONG que está a responder)
function responderDoacaoOng(artigoId, aceitar, ongRespondenteId) {
  const artigo = artigos.find(a => a.id === artigoId);
  const idOng = Number(ongRespondenteId);
  if (!artigo || artigo.estado !== "pendente_ong") return;

  if (aceitar) {
    artigo.estado = "aceite";
    artigo.ongId = idOng;
    artigo.paraTodasOngs = false;
    const numeroAleatorio = Math.floor(100000 + Math.random() * 900000);
    artigo.codigoEnvio = `RF-${numeroAleatorio}`;
  } else {
    if (!artigo.ongsRecusadas.includes(idOng)) {
      artigo.ongsRecusadas.push(idOng);
    }

    if (artigo.paraTodasOngs) {
      // Continua pendente se ainda houver pelo menos uma ONG que não recusou
      const ongsRestantes = ongs.filter(o => !artigo.ongsRecusadas.includes(o.id));
      if (ongsRestantes.length === 0) {
        artigo.estado = "parado";
        artigo.paraTodasOngs = false;
        artigo.ongId = null;
      }
    } else {
      artigo.estado = "parado";
      artigo.ongId = null;
    }
  }
}

// Devolve os artigos visíveis no portal de uma ONG específica
function obterArtigosVisiveisParaOng(ongId) {
  const id = Number(ongId);
  return artigos.filter(a => {
    if (a.estado === "aceite" && a.ongId === id) return true;
    if (a.estado === "pendente_ong") {
      if (a.paraTodasOngs) {
        return !a.ongsRecusadas.includes(id);
      }
      return a.ongId === id;
    }
    return false;
  });
}

// 3 contadores globais: artigos, ONGs, kg evitados
function obterContadores() {
  const aceites = artigos.filter(a => a.estado === "aceite");
  const ongsDistintas = new Set(aceites.map(a => a.ongId));
  const kgTotais = aceites.reduce((soma, a) => soma + a.pesoKg, 0);

  return {
    artigos: aceites.length,
    ongs: ongsDistintas.size,
    kgEvitados: kgTotais
  };
}

// Repõe o estado inicial
function reiniciarDemo() {
  artigos = JSON.parse(JSON.stringify(estadoInicialArtigos));
}