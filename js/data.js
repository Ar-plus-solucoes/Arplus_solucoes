window.ARPLUS_DATA = {
  /* Contato */
  whatsapp: "5519991874740",
  phoneDisplay: "(19) 99187-4740",
  phoneLink: "5519991874740",
  instagram: "https://www.instagram.com/arplussolucoesarcondicionado",
  instagramDisplay: "@arplussolucoesarcondicionado",
  email: "Arplussolucoes34@gmail.com",
  address: "Rua José Zacarias, 100 — Cidade Alta",
  city: "Cosmópolis/SP",

  /* Produtos
     Campos opcionais:
       image: caminho da foto, ex.: "img/produtos/fujitsu-9000.webp" (use fotos quadradas ou 4:3)
       promo: texto do selo de promoção, ex.: "10% à vista" (deixe "" quando não houver)
       specs: lista de detalhes exibidos em "Ver detalhes" */
  products: [
    {id:"fujitsu-9000", name:"Fujitsu Hi-Wall 9.000 BTUs", brand:"Fujitsu", btu:9000, type:"Inverter", image:"", promo:"", description:"Ideal para ambientes de até 12 m², com operação silenciosa.", specs:["Indicado para até 12 m²","Operação silenciosa"]},
    {id:"samsung-12000", name:"Samsung WindFree 12.000 BTUs", brand:"Samsung", btu:12000, type:"Inverter", image:"", promo:"", description:"Conforto e distribuição uniforme do ar para até 18 m².", specs:["Indicado para até 18 m²","Tecnologia WindFree"]},
    {id:"lg-18000", name:"LG Dual Inverter 18.000 BTUs", brand:"LG", btu:18000, type:"Inverter", image:"", promo:"", description:"Potência eficiente para salas e ambientes maiores.", specs:["Para salas e ambientes maiores","Compressor Dual Inverter"]},
    {id:"fujitsu-24000", name:"Fujitsu High Wall 24.000 BTUs", brand:"Fujitsu", btu:24000, type:"Inverter", image:"", promo:"", description:"Climatização para ambientes amplos de até 35 m².", specs:["Indicado para até 35 m²"]},
    {id:"samsung-9000", name:"Samsung Digital Inverter 9.000 BTUs", brand:"Samsung", btu:9000, type:"Inverter", image:"", promo:"", description:"Economia de energia e controle fácil do conforto.", specs:["Compressor Digital Inverter"]},
    {id:"lg-30000", name:"LG Dual 30.000 BTUs", brand:"LG", btu:30000, type:"Inverter", image:"", promo:"", description:"Alta capacidade para grandes ambientes comerciais.", specs:["Para grandes ambientes comerciais"]}
  ],

  /* Serviços (ícones: instalacao, manutencao, conserto, higienizacao) */
  services: [
    {icon:"instalacao", title:"Instalação", text:"Instalação completa com acabamento e teste final."},
    {icon:"manutencao", title:"Manutenção preventiva", text:"Limpeza técnica e revisão para melhor desempenho."},
    {icon:"conserto", title:"Conserto", text:"Diagnóstico e reparo de falhas no equipamento."},
    {icon:"higienizacao", title:"Higienização", text:"Limpeza profunda para reduzir odores e contaminantes."}
  ],

  /* Avaliações fixas
     IMPORTANTE: deixe aqui somente avaliações de clientes reais, com autorização para publicar.
     As enviadas pelo site ficam no Supabase e aparecem automaticamente. */
  reviews: [
    {nome:"Carla Mendes", nota:5, texto:"Instalaram um split na sala com a tubulação toda embutida na parede, sem canaleta aparente. Fizeram em uma manhã, tudo organizado e com acabamento impecável.", criado_em:"2026-11-18T10:00:00.000Z"},
    {nome:"Rafael Souza", nota:5, texto:"Antes de começar, o técnico explicou onde ficaria cada unidade e por quê. Forraram os móveis, aspiraram o pó do furo e deixaram o quarto mais limpo do que estava.", criado_em:"2026-10-29T14:30:00.000Z"},
    {nome:"Mariana Lima", nota:5, texto:"Comprei o aparelho com eles e a instalação foi feita dois dias depois. Já testaram na hora, mostraram a temperatura na saída de ar e está funcionando perfeitamente até hoje.", criado_em:"2026-09-12T09:15:00.000Z"}
  ],

  /* Trabalhos
     src: caminho da foto ou vídeo (ex.: "img/trabalhos/sala-centro.webp")
     kind: "photo" ou "video"
     category: "Residencial", "Comercial" ou "Escritório" (vira filtro na galeria)
     description: uma frase sobre o serviço feito
     A seção "Onde já instalamos" só aparece quando houver pelo menos uma foto. */
  works: [
    {title:"Instalação residencial", category:"Residencial", kind:"photo", src:"", description:"Split instalado com tubulação embutida."},
    {title:"Ar condicionado para escritório", category:"Escritório", kind:"photo", src:"", description:""},
    {title:"Projeto para comércio", category:"Comercial", kind:"photo", src:"", description:""}
  ]
};