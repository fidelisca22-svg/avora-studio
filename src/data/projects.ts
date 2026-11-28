/**
 * Portfolio projects — VERIFIED FACTS ONLY (from Camila).
 * No testimonials, metrics or results until Camila supplies real ones.
 * `published: false` keeps a project off the live site until the client
 * has approved being featured and screenshots are added.
 */
import type { Localized } from "./types";
import { ES } from "./es";

export type Project = {
  slug: string;
  name: string;
  industry: Localized;
  summary: Localized;
  services: Localized[];
  /** Brand board: what the client wanted, the style, and the real palette/fonts read from the live site. */
  brand?: {
    brief: Localized;
    style: Localized;
    palette?: { name: Localized; hex: string }[];
    fonts?: { name: string; role: Localized; css: string; weight?: number }[];
  };
  /** How the project was made — real steps only, in order. */
  process: { title: Localized; body: Localized }[];
  platform: string;
  url?: string;
  screenshot?: { desktop: string; mobile?: string }; // /public/work/<slug>-desktop.webp
  clientApproved: boolean;
  published: boolean;
};

/** Spanish: 3rd argument, or looked up in es.ts by the English text. */
const L = (en: string, pt: string, es?: string): Localized => ({ en, pt, es: es ?? ES[en] ?? en });

export const projects: Project[] = [
  {
    slug: "jacksonville-cleaners",
    name: "Jacksonville Cleaners",
    industry: L("Residential cleaning", "Limpeza residencial"),
    summary: L(
      "A lead-focused website and local search presence for a Jacksonville cleaning company.",
      "Um site focado em pedidos de orçamento e presença na busca local para uma empresa de limpeza de Jacksonville.",
    ),
    services: [
      L("Custom website", "Site sob medida"),
      L("Request a Quote flow", "Fluxo de pedido de orçamento"),
      L("GA4 lead tracking", "Rastreamento de leads no GA4"),
      L("Google Business Profile", "Perfil da Empresa no Google"),
      L("Apple Business and Bing Places", "Apple Business e Bing Places"),
      L("Google Ads setup", "Configuração do Google Ads"),
    ],
    brand: {
      brief: L(
        "A site that brings in quote requests and phone calls, and shows the business as reliable, professional and easy to talk to. Not the cheapest option, the one you can trust with your home.",
        "Um site que traga pedidos de orçamento e ligações, e mostre a empresa como confiável, profissional e fácil de conversar. Não a opção mais barata, e sim aquela a quem você confia sua casa.",
      ),
      style: L(
        "Calm and clean, like a freshly made bed. Warm cream backgrounds, navy text and soft coastal blues, with an elegant serif for headlines and a simple sans-serif for everything else.",
        "Calmo e limpo, como uma cama recém-arrumada. Fundos creme, textos em azul-marinho e azuis suaves do litoral, com uma serifa elegante nos títulos e uma fonte simples no restante.",
      ),
      // Read from the live site (Nov 2026)
      palette: [
        { name: L("Cream", "Creme"), hex: "#F5F0E8" },
        { name: L("Sand", "Areia"), hex: "#EFE8DA" },
        { name: L("Navy", "Azul-marinho"), hex: "#1E3A5F" },
        { name: L("Coastal Blue", "Azul litoral"), hex: "#4173B0" },
        { name: L("Sky", "Céu"), hex: "#C3D7EA" },
        { name: L("Sun", "Sol"), hex: "#EDCE7A" },
        { name: L("Blush", "Rosado"), hex: "#EABCB5" },
      ],
      fonts: [
        { name: "Cormorant Garamond", role: L("Headlines", "Títulos"), css: "'Cormorant Garamond', Georgia, serif", weight: 600 },
        { name: "DM Sans", role: L("Text and buttons", "Textos e botões"), css: "'DM Sans', system-ui, sans-serif", weight: 700 },
      ],
    },
    process: [
      { title: L("Message", "Mensagem"), body: L("Defined what the site needed to say: reliability, trust and attention to detail, using only claims the business can back up.", "Definimos o que o site precisava comunicar: confiança, profissionalismo e atenção aos detalhes, usando apenas informações que a empresa pode comprovar.") },
      { title: L("Website", "Site"), body: L("Designed and built the site around a Request a Quote flow, with clear ways to call or email, and launched it on Netlify.", "Criamos o site em torno de um fluxo de pedido de orçamento, com formas claras de ligar ou mandar e-mail, e publicamos na Netlify.") },
      { title: L("Tracking", "Métricas"), body: L("Set up Google Analytics 4 to track quote requests, calls, email clicks and which pages bring in leads.", "Configuramos o Google Analytics 4 para medir pedidos de orçamento, ligações, cliques no e-mail e quais páginas trazem clientes.") },
      { title: L("Local listings", "Presença local"), body: L("Set up the Google Business Profile, Apple Business and Bing Places listings as a service-area business.", "Criamos os perfis no Google Business Profile, Apple Business e Bing Places como empresa que atende na casa do cliente.") },
      { title: L("Ads", "Anúncios"), body: L("Set up a Google Ads campaign focused on phone calls and quote requests.", "Configuramos uma campanha no Google Ads focada em ligações e pedidos de orçamento.") },
    ],
    platform: "Custom code · Netlify",
    url: "https://jacksonville-cleaners.com/",
    screenshot: { desktop: "/work/jacksonville-cleaners-desktop.webp" }, // home page, captured Nov 2026
    clientApproved: true,
    published: true,
  },
  {
    slug: "coastline-cleaning-services",
    name: "Coastline Cleaning Services",
    industry: L("Residential & hospitality cleaning", "Limpeza residencial e de hospitalidade", "Limpieza residencial y de hospitalidad"),
    summary: L(
      "A website that reflects the company’s standards, makes every service easy to find, and sounds human while staying professional.",
      "Um site que reflete o padrão da empresa, deixa cada serviço fácil de encontrar e fala de um jeito humano, sem perder o profissionalismo.",
      "Un sitio que refleja el estándar de la empresa, hace que cada servicio sea fácil de encontrar y suena humano sin dejar de ser profesional.",
    ),
    services: [
      L("Website build and launch", "Criação e lançamento do site"),
      L("Domain setup", "Configuração do domínio"),
      L("Form submissions to company email", "Formulários enviados ao e-mail da empresa"),
      L("Zoho Mail business email", "E-mail profissional Zoho Mail"),
    ],
    brand: {
      brief: L(
        "A website that matches the company’s standards and vision, where customers can quickly see every service offered, from homes to vacation rentals, property management and hospitality. The client wanted it to feel human, not just polished words, while staying professional.",
        "Um site que acompanhasse o padrão e a visão da empresa, onde o cliente visse rápido todos os serviços oferecidos, de casas a aluguéis de temporada, administração de imóveis e hotelaria. A cliente queria que o site tivesse um toque humano, não só palavras bonitas, sem perder o profissionalismo.",
        "Un sitio que estuviera a la altura del estándar y la visión de la empresa, donde los clientes vieran rápido todos los servicios, desde casas hasta alquileres vacacionales, administración de propiedades y hotelería. La clienta quería que se sintiera humano, no solo palabras bonitas, sin dejar de ser profesional.",
      ),
      style: L(
        "Light and airy, like a clean coastal home: crisp whites and soft linen, deep ocean blues and a touch of aqua. A refined light serif for headlines, a clean sans-serif for text, and a small monospace for labels. Warm, welcoming words that still read as a professional company.",
        "Leve e arejado, como uma casa limpa no litoral: brancos limpos e linho suave, azuis profundos do oceano e um toque de água-marinha. Uma serifa leve e refinada nos títulos, uma fonte simples nos textos e uma monoespaçada pequena nos detalhes. Palavras acolhedoras, que ainda mostram uma empresa profissional.",
        "Ligero y fresco, como una casa limpia en la costa: blancos limpios y lino suave, azules profundos del océano y un toque de aguamarina. Una serifa ligera y elegante en los títulos, una fuente sencilla en los textos y una monoespaciada pequeña en los detalles. Palabras cálidas que siguen mostrando una empresa profesional.",
      ),
      // Read from the live site (Nov 2026)
      palette: [
        { name: L("Mist", "Névoa"), hex: "#F5F6F4" },
        { name: L("Linen", "Linho"), hex: "#F4F0E9" },
        { name: L("Sea Glass", "Vidro do mar"), hex: "#EEF2F2" },
        { name: L("Aqua", "Água-marinha"), hex: "#B3DCE2" },
        { name: L("Harbor Blue", "Azul porto"), hex: "#024362" },
        { name: L("Deep Ocean", "Oceano profundo"), hex: "#033251" },
        { name: L("Slate", "Ardósia"), hex: "#4A5A61" },
        { name: L("Ink", "Tinta"), hex: "#15262B" },
      ],
      fonts: [
        { name: "Newsreader", role: L("Headlines", "Títulos"), css: "'Newsreader', Georgia, serif", weight: 300 },
        { name: "Figtree", role: L("Text and buttons", "Textos e botões"), css: "'Figtree', system-ui, sans-serif", weight: 600 },
        { name: "IBM Plex Mono", role: L("Labels and details", "Etiquetas e detalhes"), css: "'IBM Plex Mono', ui-monospace, monospace", weight: 400 },
      ],
    },
    process: [
      { title: L("Standards", "Padrão", "Estándar"), body: L("Started from the company’s standards and vision, so the site looks and sounds like the business it represents.", "Partimos do padrão e da visão da empresa, para o site ter a cara e a voz do negócio.", "Partimos del estándar y la visión de la empresa, para que el sitio se vea y suene como el negocio.") },
      { title: L("Services", "Serviços", "Servicios"), body: L("Organized the services so visitors see right away what’s offered: homes, vacation rentals, property management and hospitality.", "Organizamos os serviços para o visitante ver logo de cara o que é oferecido: casas, aluguéis de temporada, administração de imóveis e hotelaria.", "Organizamos los servicios para que el visitante vea de inmediato lo que se ofrece: casas, alquileres vacacionales, administración de propiedades y hotelería.") },
      { title: L("Human voice", "Voz humana", "Voz humana"), body: L("Wrote the words to feel warm and personal while keeping a professional tone.", "Escrevemos os textos com um tom acolhedor e pessoal, mantendo o profissionalismo.", "Escribimos los textos con un tono cálido y personal, sin perder el profesionalismo.") },
      { title: L("Launch", "Lançamento"), body: L("Took the site live on Netlify and connected the coastline-cleaningservices.com domain.", "Colocamos o site no ar na Netlify e conectamos o domínio coastline-cleaningservices.com.") },
      { title: L("Forms", "Formulários"), body: L("Sent every form submission straight to the company’s inbox.", "Todos os formulários do site passaram a chegar direto no e-mail da empresa.") },
      { title: L("Email", "E-mail"), body: L("Set up professional business email on Zoho Mail.", "Configuramos o e-mail profissional da empresa no Zoho Mail.") },
    ],
    platform: "Netlify",
    url: "https://coastline-cleaningservices.com/",
    screenshot: { desktop: "/work/coastline-cleaning-services-desktop.webp" }, // home page, sent by Camila Nov 2026
    clientApproved: true, // Camila asked to feature it (Nov 2026)
    published: true,
  },
  {
    slug: "rio-verde-containers",
    name: "Rio Verde Containers",
    industry: L("Global container trading (B2B)", "Comércio global de contêineres (B2B)"),
    summary: L(
      "A B2B Wix store and content system for a global container trading company.",
      "Uma loja Wix B2B e sistema de conteúdo para uma empresa global de comércio de contêineres.",
    ),
    services: [
      L("Wix site and store management", "Gestão do site e loja Wix"),
      L("11-product container catalog", "Catálogo com 11 contêineres"),
      L("About, FAQ and service copy", "Textos de Sobre, FAQ e serviços"),
      L("Interactive world map", "Mapa-múndi interativo"),
      L("SEO product descriptions", "Descrições de produtos com SEO"),
    ],
    brand: {
      brief: L(
        "A professional online presence for a global container trading company: clear information, a product catalog, and a voice that shows they are an active player in the market.",
        "Uma presença online profissional para uma empresa global de comércio de contêineres: informação clara, um catálogo de produtos e um tom que mostre que ela é uma participante ativa do mercado.",
      ),
      style: L(
        "Bold and business-like, like the open sea: deep ocean teals, a strong Rio green for highlights and buttons, cream headlines, and tall condensed letters that feel industrial, like the containers themselves. The lines that sum it up: “Disciplined trading. Strategic execution. Long-term value.” and “Solutions Without Borders.”",
        "Forte e corporativo, como o mar aberto: tons profundos de verde-petróleo, um verde Rio marcante nos destaques e botões, títulos em creme e letras altas e condensadas com um ar industrial, como os próprios contêineres. As frases que resumem a marca: “Disciplined trading. Strategic execution. Long-term value.” e “Solutions Without Borders.”",
        "Fuerte y corporativo, como el mar abierto: tonos profundos de verde petróleo, un verde Rio intenso en los destacados y botones, títulos en crema y letras altas y condensadas con un aire industrial, como los propios contenedores. Las frases que resumen la marca: “Disciplined trading. Strategic execution. Long-term value.” y “Solutions Without Borders.”",
      ),
      // Read from the live site (Nov 2026)
      palette: [
        { name: L("Rio Green", "Verde Rio", "Verde Rio"), hex: "#187B5E" },
        { name: L("Deep Ocean", "Oceano profundo", "Océano profundo"), hex: "#061719" },
        { name: L("Dark Teal", "Verde-petróleo escuro", "Verde petróleo oscuro"), hex: "#0D2324" },
        { name: L("Cream", "Creme", "Crema"), hex: "#F2EFDA" },
      ],
      fonts: [
        { name: "Barlow Condensed", role: L("Headlines", "Títulos"), css: "'Barlow Condensed', 'Arial Narrow', sans-serif", weight: 600 },
        { name: "Barlow", role: L("Text", "Textos"), css: "'Barlow', system-ui, sans-serif", weight: 400 },
      ],
    },
    process: [
      { title: L("Voice", "Tom de voz"), body: L("Set a sophisticated, business-to-business voice that presents Rio Verde as an active player in the container market.", "Definimos um tom sofisticado, voltado para empresas, que apresenta a Rio Verde como participante ativa do mercado de contêineres.") },
      { title: L("Content", "Conteúdo"), body: L("Wrote the About Us, Global Presence and service pages, plus a FAQ with 20 questions in 5 categories.", "Escrevemos as páginas Sobre, Presença Global e de serviços, além de um FAQ com 20 perguntas em 5 categorias.") },
      { title: L("World map", "Mapa-múndi"), body: L("Built an interactive world map for the About page showing the 5 regions where they operate.", "Criamos um mapa-múndi interativo para a página Sobre, mostrando as 5 regiões onde a empresa atua.") },
      { title: L("Catalog", "Catálogo"), body: L("Built an 11-product container catalog — 20ft, 40ft and 40ft High Cube, new and used — with specs, SEO descriptions and quote-request pricing.", "Montamos um catálogo com 11 contêineres — 20 pés, 40 pés e 40 pés High Cube, novos e usados — com especificações, descrições para SEO e preço sob consulta.") },
    ],
    platform: "Wix",
    url: "https://www.rioverdecontainers.com/pt",
    screenshot: { desktop: "/work/rio-verde-containers-desktop.webp" }, // home page, sent by Camila Nov 2026
    clientApproved: true, // Camila asked to feature it (Nov 2026)
    published: true,
  },
  {
    slug: "sunshine-state-manufacturing",
    name: "Sunshine State Manufacturing",
    industry: L("Precision CNC machining (B2B)", "Usinagem CNC de precisão (B2B)", "Mecanizado CNC de precisión (B2B)"),
    summary: L(
      "A custom website for a Jacksonville CNC machine shop that serves aerospace, defense and industrial customers.",
      "Um site sob medida para uma usinagem CNC de Jacksonville que atende clientes da indústria aeroespacial, de defesa e industrial.",
      "Un sitio web a medida para un taller de mecanizado CNC de Jacksonville que atiende a clientes aeroespaciales, de defensa e industriales.",
    ),
    services: [
      L("Custom website", "Site sob medida", "Sitio web a medida"),
      L("Capabilities, equipment and materials pages", "Páginas de capacidades, equipamentos e materiais", "Páginas de capacidades, equipos y materiales"),
      L("Request a quote forms", "Formulários de pedido de orçamento", "Formularios de solicitud de cotización"),
      L("Launch on IONOS hosting", "Publicação na hospedagem IONOS", "Publicación en el hosting de IONOS"),
    ],
    brand: {
      brief: L(
        "A website engineers and buyers can trust: it shows exactly what the shop can make, the machines and materials it works with, and makes it easy to ask for a quote. Only real services and capabilities, nothing inflated.",
        "Um site em que engenheiros e compradores possam confiar: mostra exatamente o que a usinagem consegue fazer, as máquinas e os materiais com que trabalha, e facilita o pedido de orçamento. Só serviços e capacidades reais, nada exagerado.",
        "Un sitio en el que ingenieros y compradores puedan confiar: muestra exactamente lo que el taller puede fabricar, las máquinas y materiales con los que trabaja, y facilita pedir una cotización. Solo servicios y capacidades reales, nada exagerado.",
      ),
      style: L(
        "Technical and direct, like an engineering drawing: dark charcoal and clean light grays with the client’s signature orange, a strong grotesk for headlines and a monospace font for technical labels. The headline that sums it up: “Precision CNC turning and milling, built for long and large parts.”",
        "Técnico e direto, como um desenho de engenharia: grafite escuro e cinzas claros com o laranja da marca, uma fonte forte nos títulos e uma fonte monoespaçada nos rótulos técnicos. A frase que resume: “Precision CNC turning and milling, built for long and large parts.”",
        "Técnico y directo, como un plano de ingeniería: grafito oscuro y grises claros con el naranja de la marca, una tipografía fuerte en los títulos y una monoespaciada en las etiquetas técnicas. La frase que lo resume: “Precision CNC turning and milling, built for long and large parts.”",
      ),
      // Read from the live site (Nov 2026)
      palette: [
        { name: L("Brand Orange", "Laranja da marca", "Naranja de la marca"), hex: "#F96300" },
        { name: L("Charcoal", "Grafite", "Grafito"), hex: "#2C2C2C" },
        { name: L("Light Gray", "Cinza claro", "Gris claro"), hex: "#F2F2F2" },
        { name: L("Warm Taupe", "Taupe", "Topo cálido"), hex: "#806D61" },
      ],
      fonts: [
        { name: "Archivo", role: L("Headlines", "Títulos", "Títulos"), css: "'Archivo', system-ui, sans-serif", weight: 700 },
        { name: "IBM Plex Sans", role: L("Text", "Textos", "Textos"), css: "'IBM Plex Sans', system-ui, sans-serif", weight: 400 },
        { name: "IBM Plex Mono", role: L("Technical labels", "Rótulos técnicos", "Etiquetas técnicas"), css: "'IBM Plex Mono', ui-monospace, monospace", weight: 400 },
      ],
    },
    process: [
      { title: L("Materials", "Materiais", "Materiales"), body: L("Started from the logo, brand colors and shared folder of materials the client sent.", "Começamos pelo logo, pelas cores da marca e pela pasta de materiais que o cliente enviou.", "Empezamos con el logo, los colores de la marca y la carpeta de materiales que envió el cliente.") },
      { title: L("Direction", "Direção", "Dirección"), body: L("Agreed on a clear, technical direction based on a reference site the client liked, showing only the services and capabilities the shop really offers.", "Definimos uma direção clara e técnica com base em um site de referência que o cliente gostava, mostrando só os serviços e capacidades que a usinagem realmente oferece.", "Definimos una dirección clara y técnica a partir de un sitio de referencia que le gustaba al cliente, mostrando solo los servicios y capacidades que el taller realmente ofrece.") },
      { title: L("Page by page", "Página por página", "Página por página"), body: L("Built the site one page at a time, starting with the homepage, with the client approving each page before the next.", "Construímos o site uma página de cada vez, começando pela home, com o cliente aprovando cada página antes da próxima.", "Construimos el sitio una página a la vez, empezando por la de inicio, y el cliente aprobó cada página antes de pasar a la siguiente.") },
      { title: L("Quote requests", "Pedidos de orçamento", "Solicitudes de cotización"), body: L("Set up the request a quote forms so every request goes straight to the owner’s email.", "Configuramos os formulários de orçamento para que cada pedido chegue direto no e-mail do dono.", "Configuramos los formularios de cotización para que cada solicitud llegue directo al correo del dueño.") },
      { title: L("Launch", "Lançamento", "Lanzamiento"), body: L("Prepared the finished files for the client’s IONOS hosting.", "Preparamos os arquivos finais para a hospedagem IONOS do cliente.", "Preparamos los archivos finales para el hosting de IONOS del cliente.") },
    ],
    platform: "Custom code · IONOS",
    url: "https://www.sunshinestatemanufacturing.com/",
    screenshot: { desktop: "/work/sunshine-state-manufacturing-desktop.webp" }, // home page, captured Nov 2026
    clientApproved: true, // Camila asked to feature it (Nov 2026)
    published: true,
  },
];

export const projectSlugs = projects.map((p) => p.slug);
export const publishedProjects = projects.filter((p) => p.published);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
