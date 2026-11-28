/**
 * AVORA PRICING — single source of truth.
 *
 * Every pricing card, comparison table, home preview and quote-form option
 * reads from this file. To change a price, edit `price` here and nothing else.
 *
 * Prices are Camila's approved launch prices.
 * Inclusions, revisions and timelines marked PROPOSED are defaults from the
 * approved plan; edit them freely.
 */
import type { Localized } from "./types";
import { ES } from "./es";

export type PackageCategory = "website" | "marketing" | "branding" | "business" | "bundle";

export type FeeKind = "thirdParty" | "government";

export type Fee = {
  id: string;
  kind: FeeKind;
  label: Localized;
  note: Localized;
  /** Official page where the current amount is published. Verified before launch. */
  sourceUrl?: string;
};

export type Package = {
  id: string;
  category: PackageCategory;
  name: Localized;
  summary: Localized;
  price: number; // USD
  /** "+" = starting price (custom quote), "/month" = monthly plan. */
  priceSuffix?: "+" | "/month";
  /** No set price: shown as "Custom quote". */
  custom?: boolean;
  /** Who it's for (one line). */
  audience?: Localized;
  /** Short extra line under the list (e.g. delivery, billing terms). */
  note?: Localized;
  /** Optional add-ons. */
  upgrades?: Localized[];
  featured?: boolean;
  pages?: string; // "Up to 3"
  revisions?: number;
  timeline?: Localized;
  includes: Localized[];
  excludes: Localized[];
  fees: string[]; // Fee ids, shown separately from Avora's price
  bundleOf?: string[]; // Package ids
};

/** Spanish: pass it as the 3rd argument, or it is looked up in es.ts by the English text. */
const L = (en: string, pt: string, es?: string): Localized => ({ en, pt, es: es ?? ES[en] ?? en });

/* ---------------------------------------------------------------- Fees -- */

export const fees: Fee[] = [
  {
    id: "domain",
    kind: "thirdParty",
    label: L("Domain name", "Domínio"),
    note: L("Paid yearly to your domain registrar.", "Pago anualmente ao registrador do domínio."),
  },
  {
    id: "hosting",
    kind: "thirdParty",
    label: L("Website hosting", "Hospedagem do site"),
    note: L("Paid to the hosting provider; many small sites qualify for a free tier.", "Pago ao provedor de hospedagem; muitos sites pequenos se qualificam para o plano gratuito."),
  },
  {
    id: "email",
    kind: "thirdParty",
    label: L("Business email", "E-mail profissional"),
    note: L("Paid to the email provider, per user.", "Pago ao provedor de e-mail, por usuário."),
  },
  {
    id: "adSpend",
    kind: "thirdParty",
    label: L("Advertising budget", "Orçamento de anúncios"),
    note: L("Paid by you directly to Google or Meta. Not part of Avora's monthly fee.", "Pago por você diretamente ao Google ou à Meta. Não faz parte da mensalidade da Avora."),
  },
  {
    id: "stateFiling",
    kind: "government",
    label: L("State LLC filing fee", "Taxa estadual de registro da LLC"),
    note: L("Set by the state and paid to the state. Amount shown at checkout on the state's site.", "Definida e cobrada pelo estado. O valor aparece no site oficial do estado."),
    sourceUrl: "https://dos.fl.gov/sunbiz/", // TODO: verify link before launch
  },
  {
    id: "einFree",
    kind: "government",
    label: L("IRS EIN fee", "Taxa do IRS para EIN"),
    note: L("$0 — the IRS issues EINs for free. Avora charges only for optional help.", "US$ 0 — o IRS emite o EIN gratuitamente. A Avora cobra apenas pela ajuda opcional."),
    sourceUrl: "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number", // TODO: verify
  },
  {
    id: "itinDocs",
    kind: "government",
    label: L("ITIN document certification", "Certificação de documentos do ITIN"),
    note: L("The IRS charges no ITIN fee. Certified copies or an Acceptance Agent may have their own costs.", "O IRS não cobra taxa pelo ITIN. Cópias autenticadas ou um Acceptance Agent podem ter custos próprios."),
    sourceUrl: "https://www.irs.gov/individuals/individual-taxpayer-identification-number", // TODO: verify
  },
];

/* ------------------------------------------------------------ Packages -- */

export const packages: Package[] = [
  // ======================================================= 1. START YOUR BUSINESS
  {
    id: "ein-assistance",
    category: "business",
    name: L("EIN Application Assistance", "Assistência para EIN"),
    summary: L("Help preparing and submitting your EIN application.", "Ajuda para preparar e enviar seu pedido de EIN."),
    audience: L("New business owners who want help getting it right the first time.", "Novos empresários que querem ajuda para fazer certo da primeira vez.", "Nuevos dueños de negocio que quieren ayuda para hacerlo bien a la primera."),
    price: 75,
    timeline: L("1–3 business days", "1–3 dias úteis", "1–3 días hábiles"),
    includes: [L("Form SS-4 preparation support", "Apoio no preenchimento do Formulário SS-4"), L("Submission support", "Apoio no envio")],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária"), L("Guaranteed approval", "Garantia de aprovação", "Garantía de aprobación")],
    fees: ["einFree"],
  },
  {
    id: "llc-assistance",
    category: "business",
    name: L("LLC Formation Assistance", "Assistência para Abertura de LLC"),
    summary: L("Help filing your LLC with the state.", "Ajuda para registrar sua LLC no estado."),
    audience: L("Anyone ready to register a new LLC.", "Quem está pronto para registrar uma nova LLC.", "Quien está listo para registrar una nueva LLC."),
    price: 149,
    timeline: L("2–5 business days to file", "2–5 dias úteis para enviar", "2–5 días hábiles para presentar"),
    includes: [L("Name availability check", "Verificação de disponibilidade do nome"), L("Articles of Organization filing support", "Apoio no registro dos Articles of Organization")],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária"), L("Custom operating agreement", "Operating agreement personalizado"), L("Guaranteed approval", "Garantia de aprovação", "Garantía de aprobación")],
    fees: ["stateFiling"],
  },
  {
    id: "itin-assistance",
    category: "business",
    name: L("ITIN Application Assistance", "Assistência para ITIN"),
    summary: L("Help preparing your Form W-7 application package.", "Ajuda para preparar o pacote do Formulário W-7."),
    audience: L("People who need an ITIN and want help with the paperwork.", "Quem precisa de ITIN e quer ajuda com a papelada.", "Quienes necesitan un ITIN y quieren ayuda con el papeleo."),
    price: 175,
    timeline: L("About 1 week to prepare", "Cerca de 1 semana para preparar", "Alrededor de 1 semana para preparar"),
    includes: [
      L("Form W-7 preparation support", "Apoio no preenchimento do Formulário W-7"),
      L("General document checklist based on IRS instructions", "Lista geral de documentos com base nas instruções do IRS", "Lista general de documentos según las instrucciones del IRS"),
    ],
    excludes: [
      L("Legal or tax advice", "Consultoria jurídica ou tributária"),
      L("Eligibility decisions", "Decisão sobre elegibilidade", "Decisiones sobre elegibilidad"),
      L("Document certification (Avora is not a Certifying Acceptance Agent)", "Certificação de documentos (a Avora não é Certifying Acceptance Agent)"),
      L("Tax return preparation", "Preparação de declaração de imposto"),
    ],
    fees: ["itinDocs"],
  },
  {
    id: "business-email",
    category: "business",
    name: L("Professional Business Email Setup", "Configuração de E\u2011mail Profissional", "Configuración de Correo Profesional"), // non-breaking hyphen keeps "E-mail" together
    summary: L("An email address with your own domain, like hello@yourbusiness.com.", "Um e-mail com o seu domínio, como contato@suaempresa.com.", "Un correo con tu propio dominio, como hola@tunegocio.com."),
    audience: L("Businesses still using a personal Gmail or Yahoo address.", "Empresas que ainda usam um Gmail ou Yahoo pessoal.", "Negocios que todavía usan un Gmail o Yahoo personal."),
    price: 79,
    timeline: L("1–3 business days", "1–3 dias úteis", "1–3 días hábiles"),
    includes: [
      L("Domain email configuration assistance", "Ajuda para configurar o e-mail no seu domínio", "Ayuda para configurar el correo en tu dominio"),
      L("Basic mailbox setup", "Configuração básica da caixa de entrada", "Configuración básica del buzón"),
      L("Help connecting the account to your phone and computer", "Ajuda para conectar a conta no celular e no computador", "Ayuda para conectar la cuenta en tu celular y computadora"),
      L("Basic DNS configuration", "Configuração básica de DNS", "Configuración básica de DNS"),
    ],
    excludes: [L("Email provider subscription (Google Workspace, Microsoft 365, etc.)", "Assinatura do provedor de e-mail (Google Workspace, Microsoft 365 etc.)", "Suscripción al proveedor de correo (Google Workspace, Microsoft 365, etc.)")],
    fees: ["email", "domain"],
  },
  {
    id: "llc-ein-bundle",
    category: "business",
    name: L("LLC + EIN Bundle", "Pacote LLC + EIN"),
    summary: L("Form your LLC and get your EIN in one step.", "Abra sua LLC e obtenha seu EIN de uma vez."),
    audience: L("New business owners starting from zero.", "Novos empresários começando do zero.", "Nuevos dueños de negocio que empiezan desde cero."),
    price: 199,
    featured: true,
    bundleOf: ["llc-assistance", "ein-assistance"],
    includes: [L("LLC Formation Assistance", "Assistência para Abertura de LLC"), L("EIN Application Assistance", "Assistência para EIN")],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária")],
    fees: ["stateFiling", "einFree"],
  },
  {
    id: "business-starter-bundle",
    category: "business",
    name: L("Business Starter Bundle", "Pacote Empresa Inicial"),
    summary: L("Your LLC, EIN and a professional email, done together.", "Sua LLC, EIN e e-mail profissional, tudo junto.", "Tu LLC, EIN y correo profesional, todo junto."),
    audience: L("New business owners who want to look professional from day one.", "Novos empresários que querem parecer profissionais desde o primeiro dia.", "Nuevos dueños de negocio que quieren verse profesionales desde el primer día."),
    price: 259,
    bundleOf: ["llc-assistance", "ein-assistance", "business-email"],
    includes: [L("LLC Formation Assistance", "Assistência para Abertura de LLC"), L("EIN Application Assistance", "Assistência para EIN"), L("Professional Business Email Setup", "Configuração de E-mail Profissional", "Configuración de Correo Profesional")],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária")],
    fees: ["stateFiling", "einFree", "email", "domain"],
  },
  {
    id: "business-launch-assistance",
    category: "business",
    name: L("Business Launch Assistance", "Assistência para Lançar a Empresa", "Asistencia para Lanzar tu Negocio"),
    summary: L("Hands-on help with the practical steps after your business is registered.", "Ajuda prática com os próximos passos depois que a empresa é registrada.", "Ayuda práctica con los siguientes pasos después de registrar tu negocio."),
    audience: L("Owners who want someone to help organize the launch.", "Empresários que querem ajuda para organizar o lançamento.", "Dueños que quieren ayuda para organizar el lanzamiento."),
    price: 0,
    custom: true,
    includes: [
      L("Domain registration assistance", "Ajuda para registrar o domínio", "Ayuda para registrar el dominio"),
      L("Business email configuration", "Configuração do e-mail profissional", "Configuración del correo profesional"),
      L("Business launch checklist", "Checklist de lançamento da empresa", "Lista de pasos para lanzar tu negocio"),
      L("Basic business document organization", "Organização básica dos documentos da empresa", "Organización básica de los documentos del negocio"),
      L("Guidance on next administrative steps", "Orientação sobre os próximos passos administrativos", "Orientación sobre los siguientes pasos administrativos"),
      L("Referrals to licensed professionals when needed", "Indicação de profissionais licenciados quando necessário", "Referencias a profesionales con licencia cuando sea necesario"),
    ],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária")],
    fees: ["domain", "email"],
  },

  // ========================================================== 2. BUILD YOUR BRAND
  {
    id: "logo-design",
    category: "branding",
    name: L("Logo Design", "Design de Logo", "Diseño de Logo"),
    summary: L("A logo that fits your business, ready to use everywhere.", "Um logo que combina com o seu negócio, pronto para usar em todo lugar.", "Un logo que va con tu negocio, listo para usar en todas partes."),
    audience: L("New businesses that need a logo, or owners ready to replace a homemade one.", "Negócios novos que precisam de logo, ou quem quer trocar um logo feito em casa.", "Negocios nuevos que necesitan logo, o quien quiere cambiar uno hecho en casa."),
    price: 149,
    priceSuffix: "+",
    revisions: 2,
    timeline: L("1–2 weeks", "1–2 semanas"),
    includes: [
      L("2 initial logo concepts", "2 conceitos iniciais de logo", "2 conceptos iniciales de logo"),
      L("Up to 2 revision rounds on the concept you choose", "Até 2 rodadas de ajustes no conceito escolhido", "Hasta 2 rondas de cambios en el concepto que elijas"),
      L("Primary logo", "Logo principal", "Logo principal"),
      L("Transparent PNG", "PNG com fundo transparente", "PNG con fondo transparente"),
      L("SVG file", "Arquivo SVG", "Archivo SVG"),
      L("Basic color variations", "Variações básicas de cor", "Variaciones básicas de color"),
    ],
    excludes: [L("Full brand guide (see Brand Identity Kit)", "Guia de marca completo (veja o Kit de Identidade)", "Guía de marca completa (ver Kit de Identidad)"), L("Trademark registration", "Registro de marca", "Registro de marca")],
    upgrades: [L("Extra revision round", "Rodada extra de ajustes", "Ronda extra de cambios"), L("Business Card Package", "Pacote de Cartões de Visita")],
    fees: [],
  },
  {
    id: "brand-identity-kit",
    category: "branding",
    name: L("Brand Identity Kit", "Kit de Identidade Visual", "Kit de Identidad Visual"),
    summary: L("Everything your brand needs to look the same everywhere.", "Tudo o que sua marca precisa para ter a mesma cara em todo lugar.", "Todo lo que tu marca necesita para verse igual en todas partes."),
    audience: L("Businesses that want a complete, consistent look before launching or growing.", "Negócios que querem uma identidade completa e consistente antes de lançar ou crescer.", "Negocios que quieren una imagen completa y consistente antes de lanzar o crecer."),
    price: 349,
    priceSuffix: "+",
    featured: true,
    revisions: 2,
    timeline: L("2–3 weeks", "2–3 semanas"),
    includes: [
      L("Primary logo", "Logo principal", "Logo principal"),
      L("Secondary logo or submark", "Logo secundário ou ícone", "Logo secundario o ícono"),
      L("Brand color palette", "Paleta de cores da marca", "Paleta de colores de la marca"),
      L("Typography recommendations", "Recomendação de fontes", "Recomendación de tipografías"),
      L("Social media profile images for 2 platforms", "Imagens de perfil para 2 redes sociais", "Imágenes de perfil para 2 redes sociales"),
      L("Mini brand style guide (PDF)", "Mini guia de estilo da marca (PDF)", "Mini guía de estilo de la marca (PDF)"),
      L("Exported logo files (PNG, SVG)", "Arquivos do logo exportados (PNG, SVG)", "Archivos del logo exportados (PNG, SVG)"),
    ],
    excludes: [L("Website design", "Design de site", "Diseño de sitio web"), L("Printing", "Impressão", "Impresión")],
    upgrades: [L("Business Card Package", "Pacote de Cartões de Visita"), L("Social Media Starter Kit", "Kit Inicial para Redes Sociais", "Kit Inicial para Redes Sociales")],
    fees: [],
  },
  {
    id: "business-cards",
    category: "branding",
    name: L("Business Card Package", "Pacote de Cartões de Visita"),
    summary: L("A custom business card design, printed in high quality.", "Design de cartão de visita personalizado, impresso em alta qualidade."),
    audience: L("Anyone who meets clients in person.", "Quem encontra clientes pessoalmente.", "Quien se reúne con clientes en persona."),
    price: 80,
    timeline: L("About 15 days", "Cerca de 15 dias", "Alrededor de 15 días"),
    includes: [
      L("Custom business card design", "Design de cartão de visita personalizado"),
      L("50 high-quality printed business cards", "50 cartões de visita impressos em alta qualidade"),
      L("Sent to your address or picked up in Jacksonville", "Enviados para o seu endereço ou retirados em Jacksonville", "Enviadas a tu dirección o recogidas en Jacksonville"),
    ],
    excludes: [L("Logo design (see Logo Design)", "Design de logo (veja Design de Logo)", "Diseño de logo (ver Diseño de Logo)")],
    upgrades: [L("Digital Business Card", "Cartão de Visita Digital", "Tarjeta de Presentación Digital")],
    fees: [],
  },
  {
    id: "digital-business-card",
    category: "branding",
    name: L("Digital Business Card", "Cartão de Visita Digital", "Tarjeta de Presentación Digital"),
    summary: L("A contact card people open on their phone and save in one tap.", "Um cartão que as pessoas abrem no celular e salvam com um toque.", "Una tarjeta que la gente abre en el celular y guarda con un toque."),
    audience: L("Anyone who shares their contact at events, on social media or by text.", "Quem compartilha o contato em eventos, nas redes ou por mensagem.", "Quien comparte su contacto en eventos, redes sociales o por mensaje."),
    price: 59,
    priceSuffix: "+",
    revisions: 1,
    timeline: L("3–5 business days", "3–5 dias úteis", "3–5 días hábiles"),
    includes: [
      L("Digital contact card", "Cartão de contato digital", "Tarjeta de contacto digital"),
      L("Tap-to-call and tap-to-email links", "Links para ligar e enviar e-mail com um toque", "Enlaces para llamar y enviar correo con un toque"),
      L("Website and social links", "Links do site e das redes sociais", "Enlaces del sitio web y redes sociales"),
      L("QR code", "QR code", "Código QR"),
      L("Made for phones", "Feito para celular", "Hecho para celular"),
    ],
    excludes: [L("Printed cards", "Cartões impressos", "Tarjetas impresas")],
    fees: [],
  },
  {
    id: "social-starter-kit",
    category: "branding",
    name: L("Social Media Starter Kit", "Kit Inicial para Redes Sociais", "Kit Inicial para Redes Sociales"),
    summary: L("Profiles that look professional and templates that make posting easier.", "Perfis com cara profissional e modelos que facilitam postar.", "Perfiles con imagen profesional y plantillas que facilitan publicar."),
    audience: L("Businesses that post themselves and want a consistent look.", "Negócios que postam por conta própria e querem uma imagem consistente.", "Negocios que publican por su cuenta y quieren una imagen consistente."),
    price: 199,
    revisions: 1,
    timeline: L("About 1 week", "Cerca de 1 semana", "Alrededor de 1 semana"),
    includes: [
      L("Optimization of 2 social media profiles", "Otimização de 2 perfis nas redes sociais", "Optimización de 2 perfiles en redes sociales"),
      L("Bio writing", "Texto da bio", "Texto de la biografía"),
      L("6 branded post templates", "6 modelos de post com a sua marca", "6 plantillas de publicación con tu marca"),
      L("Basic visual consistency", "Consistência visual básica", "Consistencia visual básica"),
      L("Social profile recommendations", "Recomendações para os perfis", "Recomendaciones para los perfiles"),
    ],
    excludes: [L("Ongoing posting (see Social Growth)", "Postagens mensais (veja Crescimento nas Redes)", "Publicaciones mensuales (ver Crecimiento en Redes)")],
    fees: [],
  },

  // ===================================================== 3. CREATE YOUR WEBSITE
  {
    id: "starter-website",
    category: "website",
    name: L("Starter Website", "Site Inicial"),
    summary: L("A clean, mobile-ready site to get you online fast.", "Um site limpo e pronto para celular para você entrar online rápido."),
    audience: L("New businesses that need a simple, professional site.", "Negócios novos que precisam de um site simples e profissional.", "Negocios nuevos que necesitan un sitio simple y profesional."),
    price: 499,
    pages: "3",
    revisions: 1,
    timeline: L("1–2 weeks", "1–2 semanas"),
    includes: [
      L("Up to 3 pages", "Até 3 páginas"),
      L("Mobile-responsive design", "Design adaptado para celular", "Diseño adaptado al celular"),
      L("Contact form", "Formulário de contato"),
      L("Basic on-page SEO", "SEO on-page básico", "SEO on-page básico"),
      L("Google Analytics setup", "Configuração do Google Analytics", "Configuración de Google Analytics"),
      L("Basic website launch assistance", "Ajuda básica para colocar o site no ar", "Ayuda básica para publicar el sitio"),
    ],
    excludes: [L("Copywriting", "Redação dos textos"), L("Online store", "Loja virtual")],
    upgrades: [L("Logo Design", "Design de Logo", "Diseño de Logo"), L("Professional Business Email Setup", "Configuração de E-mail Profissional", "Configuración de Correo Profesional")],
    fees: ["domain", "hosting"],
  },
  {
    id: "business-website",
    category: "website",
    name: L("Business Website", "Site Empresarial"),
    summary: L("A complete site built to bring in quote requests.", "Um site completo feito para gerar pedidos de orçamento."),
    audience: L("Service businesses that want more calls and quote requests.", "Empresas de serviços que querem mais ligações e pedidos de orçamento.", "Negocios de servicios que quieren más llamadas y solicitudes de cotización."),
    price: 899,
    featured: true,
    pages: "6",
    revisions: 2,
    timeline: L("2–3 weeks", "2–3 semanas"),
    includes: [
      L("Up to 6 pages", "Até 6 páginas"),
      L("Everything in Starter", "Tudo do Inicial"),
      L("Quote request form", "Formulário de orçamento"),
      L("Google Business Profile setup assistance", "Ajuda para configurar o Perfil da Empresa no Google", "Ayuda para configurar el Perfil de Empresa en Google"),
      L("On-page SEO", "SEO on-page"),
      L("Blog-ready structure", "Estrutura pronta para blog"),
    ],
    excludes: [L("Online store", "Loja virtual")],
    upgrades: [L("Second language", "Segundo idioma", "Segundo idioma"), L("Digital Essentials monthly plan", "Plano mensal Essenciais Digitais", "Plan mensual Esenciales Digitales")],
    fees: ["domain", "hosting"],
  },
  {
    id: "premium-website",
    category: "website",
    name: L("Premium Website", "Site Premium"),
    summary: L("One website. More languages. More opportunities.", "Um site. Mais idiomas. Mais oportunidades.", "Un sitio. Más idiomas. Más oportunidades."),
    audience: L("Businesses that serve customers in more than one language, or need custom features.", "Empresas que atendem clientes em mais de um idioma ou precisam de recursos sob medida.", "Negocios que atienden clientes en más de un idioma o necesitan funciones a medida."),
    price: 1499,
    priceSuffix: "+",
    pages: "7",
    revisions: 3,
    timeline: L("3–5 weeks", "3–5 semanas"),
    includes: [
      L("7 unique pages as the starting scope", "7 páginas únicas como escopo inicial", "7 páginas únicas como alcance inicial"),
      L("Custom design and functionality", "Design e funcionalidades sob medida", "Diseño y funciones a medida"),
      L("Mobile-responsive layout", "Layout adaptado para celular", "Diseño adaptado al celular"),
      L("Advanced on-page SEO foundations", "Base avançada de SEO on-page", "Base avanzada de SEO on-page"),
      L("Website in up to 3 languages", "Site em até 3 idiomas", "Sitio en hasta 3 idiomas"),
      L("Language switcher", "Botão para trocar de idioma", "Botón para cambiar de idioma"),
      L("Navigation, buttons and forms in each language", "Menu, botões e formulários em cada idioma", "Menú, botones y formularios en cada idioma"),
      L("SEO basics for each language", "SEO básico para cada idioma", "SEO básico para cada idioma"),
      L("Booking or online store integration (subject to scope)", "Integração de agendamento ou loja (conforme o escopo)", "Integración de reservas o tienda (según el alcance)"),
      L("Google Analytics integration", "Integração com o Google Analytics", "Integración con Google Analytics"),
    ],
    excludes: [
      L("Professional translation", "Tradução profissional", "Traducción profesional"),
      L("More than 3 languages (custom quote)", "Mais de 3 idiomas (orçamento sob medida)", "Más de 3 idiomas (cotización a medida)"),
      L("Unlimited pages or integrations", "Páginas ou integrações ilimitadas", "Páginas o integraciones ilimitadas"),
    ],
    fees: ["domain", "hosting"],
  },
  {
    id: "landing-page",
    category: "website",
    name: L("Landing Page Design", "Design de Landing Page", "Diseño de Landing Page"),
    summary: L("One focused page for an ad campaign, a promotion or a single service.", "Uma página focada para um anúncio, uma promoção ou um serviço.", "Una página enfocada para un anuncio, una promoción o un servicio."),
    audience: L("Businesses running ads or promoting one offer.", "Negócios que fazem anúncios ou divulgam uma oferta específica.", "Negocios que hacen anuncios o promueven una oferta."),
    price: 299,
    priceSuffix: "+",
    pages: "1",
    revisions: 2,
    timeline: L("About 1 week", "Cerca de 1 semana", "Alrededor de 1 semana"),
    includes: [
      L("One conversion-focused landing page", "1 landing page focada em conversão", "1 landing page enfocada en conversión"),
      L("Mobile-responsive design", "Design adaptado para celular", "Diseño adaptado al celular"),
      L("Clear call to action", "Chamada para ação clara", "Llamado a la acción claro"),
      L("Contact or lead form", "Formulário de contato ou de cadastro", "Formulario de contacto o registro"),
      L("Basic SEO setup", "SEO básico"),
      L("Basic analytics setup", "Configuração básica de analytics", "Configuración básica de analytics"),
    ],
    excludes: [L("Ad management", "Gestão de anúncios", "Gestión de anuncios"), L("Copywriting", "Redação dos textos")],
    upgrades: [L("Google Ads Setup", "Configuração de Google Ads", "Configuración de Google Ads"), L("Meta Ads Setup", "Configuração de Meta Ads", "Configuración de Meta Ads")],
    fees: ["domain", "hosting"],
  },
  {
    id: "website-refresh",
    category: "website",
    name: L("Website Refresh", "Renovação de Site", "Renovación de Sitio Web"),
    summary: L("Fix what isn't working on the site you already have.", "Melhore o que não está funcionando no site que você já tem.", "Mejora lo que no está funcionando en el sitio que ya tienes."),
    audience: L("Businesses with a site that looks dated or doesn't bring in calls.", "Negócios com um site antigo ou que não gera contatos.", "Negocios con un sitio anticuado o que no genera llamadas."),
    price: 299,
    priceSuffix: "+",
    revisions: 1,
    timeline: L("1–2 weeks", "1–2 semanas"),
    includes: [
      L("Review of your current website", "Análise do seu site atual", "Revisión de tu sitio actual"),
      L("Improvements to up to 3 sections", "Melhorias em até 3 seções", "Mejoras en hasta 3 secciones"),
      L("Mobile layout fixes", "Ajustes para celular", "Ajustes para celular"),
      L("Stronger calls to action", "Chamadas para ação mais fortes", "Llamados a la acción más fuertes"),
      L("Basic content and visual refinements", "Ajustes básicos de texto e visual", "Ajustes básicos de texto y diseño"),
    ],
    excludes: [L("Full redesign or major development (custom quote)", "Redesign completo ou grandes mudanças técnicas (orçamento sob medida)", "Rediseño completo o cambios técnicos grandes (cotización a medida)")],
    fees: [],
  },

  // ===================================================== 4. GROW YOUR BUSINESS
  // One-time ---------------------------------------------------------------------
  {
    id: "gbp-setup",
    category: "marketing",
    name: L("Google Business Profile Setup", "Configuração do Perfil da Empresa no Google", "Configuración del Perfil de Empresa en Google"),
    summary: L("Show up on Google Maps and local search with a complete profile.", "Apareça no Google Maps e nas buscas locais com um perfil completo.", "Aparece en Google Maps y en búsquedas locales con un perfil completo."),
    audience: L("Local service businesses: cleaners, contractors, salons, home services.", "Negócios locais de serviços: limpeza, construção, salões, serviços residenciais.", "Negocios locales de servicios: limpieza, construcción, salones, servicios para el hogar."),
    price: 149,
    timeline: L("About 1 week, plus Google's verification time", "Cerca de 1 semana, mais o tempo de verificação do Google", "Alrededor de 1 semana, más el tiempo de verificación de Google"),
    includes: [
      L("Profile creation or optimization", "Criação ou otimização do perfil", "Creación u optimización del perfil"),
      L("Business description", "Descrição da empresa", "Descripción del negocio"),
      L("Relevant business categories", "Categorias certas para o seu negócio", "Categorías adecuadas para tu negocio"),
      L("Services and service area", "Serviços e área de atendimento", "Servicios y área de servicio"),
      L("Photo and branding guidance", "Orientação sobre fotos e identidade visual", "Orientación sobre fotos e identidad visual"),
      L("Verification assistance", "Ajuda com a verificação", "Ayuda con la verificación"),
    ],
    excludes: [L("Guaranteed verification or rankings", "Garantia de verificação ou posição no Google", "Garantía de verificación o posición en Google")],
    note: L("Google Business Profile is free from Google. Our fee is for the setup help.", "O Perfil da Empresa no Google é gratuito. Nossa taxa é pela ajuda na configuração.", "El Perfil de Empresa en Google es gratis. Nuestra tarifa es por la ayuda con la configuración."),
    fees: [],
  },
  {
    id: "local-visibility",
    category: "marketing",
    name: L("Local Business Visibility Package", "Pacote de Visibilidade Local", "Paquete de Visibilidad Local"),
    summary: L("Help local customers find you on Google.", "Ajude clientes da sua região a encontrar você no Google.", "Ayuda a los clientes de tu zona a encontrarte en Google."),
    audience: L("Cleaning companies, contractors, salons and home service providers.", "Empresas de limpeza, construtoras, salões e serviços residenciais.", "Empresas de limpieza, contratistas, salones y servicios para el hogar."),
    price: 249,
    timeline: L("1–2 weeks", "1–2 semanas"),
    includes: [
      L("Google Business Profile setup or optimization", "Configuração ou otimização do Perfil da Empresa no Google", "Configuración u optimización del Perfil de Empresa en Google"),
      L("Local SEO basics", "SEO local básico", "SEO local básico"),
      L("Business description and services optimization", "Otimização da descrição e dos serviços", "Optimización de la descripción y los servicios"),
      L("Local keyword recommendations", "Recomendação de palavras-chave locais", "Recomendación de palabras clave locales"),
      L("Review request message template", "Modelo de mensagem para pedir avaliações", "Plantilla de mensaje para pedir reseñas"),
      L("Basic local visibility recommendations", "Recomendações básicas de visibilidade local", "Recomendaciones básicas de visibilidad local"),
    ],
    excludes: [L("Guaranteed verification or rankings", "Garantia de verificação ou posição no Google", "Garantía de verificación o posición en Google"), L("Monthly updates (see Digital Essentials)", "Atualizações mensais (veja Essenciais Digitais)", "Actualizaciones mensuales (ver Esenciales Digitales)")],
    note: L("Google Business Profile is free from Google. Our fee is for the setup help.", "O Perfil da Empresa no Google é gratuito. Nossa taxa é pela ajuda na configuração.", "El Perfil de Empresa en Google es gratis. Nuestra tarifa es por la ayuda con la configuración."),
    fees: [],
  },
  {
    id: "google-ads-setup",
    category: "marketing",
    name: L("Google Ads Setup", "Configuração de Google Ads", "Configuración de Google Ads"),
    summary: L("Your first Google Ads campaign, set up properly from the start.", "Sua primeira campanha no Google Ads, configurada do jeito certo.", "Tu primera campaña de Google Ads, configurada bien desde el inicio."),
    audience: L("Businesses ready to test paid ads on Google search.", "Negócios prontos para testar anúncios pagos no Google.", "Negocios listos para probar anuncios pagados en Google."),
    price: 249,
    priceSuffix: "+",
    timeline: L("About 1 week", "Cerca de 1 semana", "Alrededor de 1 semana"),
    includes: [
      L("Initial campaign strategy", "Estratégia inicial da campanha", "Estrategia inicial de la campaña"),
      L("Keyword research", "Pesquisa de palavras-chave", "Investigación de palabras clave"),
      L("Setup of 1 campaign", "Configuração de 1 campanha", "Configuración de 1 campaña"),
      L("Ad copy", "Textos dos anúncios", "Textos de los anuncios"),
      L("Basic conversion tracking setup", "Configuração básica de acompanhamento de conversões", "Configuración básica de seguimiento de conversiones"),
    ],
    excludes: [L("Advertising budget", "Orçamento de anúncios", "Presupuesto de anuncios"), L("Ongoing management (see Ads & Growth)", "Gestão mensal (veja Anúncios e Crescimento)", "Gestión mensual (ver Anuncios y Crecimiento)")],
    fees: ["adSpend"],
  },
  {
    id: "meta-ads-setup",
    category: "marketing",
    name: L("Meta Ads Setup", "Configuração de Meta Ads", "Configuración de Meta Ads"),
    summary: L("Your first Facebook or Instagram ad campaign, set up properly.", "Sua primeira campanha no Facebook ou Instagram, configurada do jeito certo.", "Tu primera campaña en Facebook o Instagram, configurada bien."),
    audience: L("Businesses that want to reach people on Facebook and Instagram.", "Negócios que querem alcançar pessoas no Facebook e no Instagram.", "Negocios que quieren llegar a la gente en Facebook e Instagram."),
    price: 249,
    priceSuffix: "+",
    timeline: L("About 1 week", "Cerca de 1 semana", "Alrededor de 1 semana"),
    includes: [
      L("Facebook or Instagram campaign setup (1 campaign)", "Configuração de campanha no Facebook ou Instagram (1 campanha)", "Configuración de campaña en Facebook o Instagram (1 campaña)"),
      L("Audience research", "Pesquisa de público", "Investigación de público"),
      L("Campaign structure", "Estrutura da campanha", "Estructura de la campaña"),
      L("Ad copy", "Textos dos anúncios", "Textos de los anuncios"),
      L("Creative recommendations", "Recomendações para as imagens e vídeos", "Recomendaciones para imágenes y videos"),
      L("Basic tracking setup", "Configuração básica de acompanhamento", "Configuración básica de seguimiento"),
    ],
    excludes: [L("Advertising budget", "Orçamento de anúncios", "Presupuesto de anuncios"), L("Ongoing management (see Ads & Growth)", "Gestão mensal (veja Anúncios e Crescimento)", "Gestión mensual (ver Anuncios y Crecimiento)")],
    fees: ["adSpend"],
  },
  {
    id: "marketing-consultation",
    category: "marketing",
    name: L("Marketing Consultation", "Consultoria de Marketing", "Consultoría de Marketing"),
    summary: L("A focused hour on what to do next to reach more customers.", "Uma hora focada no que fazer agora para alcançar mais clientes.", "Una hora enfocada en qué hacer para llegar a más clientes."),
    audience: L("Owners who want clear direction before spending on marketing.", "Empresários que querem um direcionamento claro antes de investir em marketing.", "Dueños que quieren una dirección clara antes de invertir en marketing."),
    price: 99,
    timeline: L("Written notes within 2 business days", "Recomendações por escrito em até 2 dias úteis", "Recomendaciones por escrito en 2 días hábiles"),
    includes: [
      L("60-minute call (video or phone)", "Conversa de 60 minutos (vídeo ou telefone)", "Llamada de 60 minutos (video o teléfono)"),
      L("Review of your current online presence", "Análise da sua presença online atual", "Revisión de tu presencia en línea actual"),
      L("Talk through your business and marketing goals", "Conversa sobre seus objetivos de negócio e marketing", "Conversación sobre tus metas de negocio y marketing"),
      L("Written action recommendations", "Recomendações de ação por escrito", "Recomendaciones de acción por escrito"),
    ],
    excludes: [L("Doing the work (available as a separate service)", "Execução do trabalho (disponível como serviço separado)", "Hacer el trabajo (disponible como servicio aparte)")],
    fees: [],
  },

  // Monthly ------------------------------------------------------------------------
  {
    id: "digital-essentials",
    category: "marketing",
    name: L("Digital Essentials", "Essenciais Digitais"),
    summary: L("Keep your local presence active and up to date.", "Mantenha sua presença local ativa e atualizada."),
    audience: L("Local businesses that want to stay visible on Google.", "Negócios locais que querem continuar visíveis no Google.", "Negocios locales que quieren seguir visibles en Google."),
    price: 249,
    priceSuffix: "/month",
    includes: [
      L("4 Google Business Profile posts per month", "4 posts por mês no Perfil da Empresa no Google", "4 publicaciones al mes en el Perfil de Empresa en Google"),
      L("Monthly SEO check with up to 3 small fixes", "Revisão mensal de SEO com até 3 pequenos ajustes", "Revisión mensual de SEO con hasta 3 ajustes pequeños"),
      L("1 monthly performance report", "1 relatório mensal de resultados", "1 informe mensual de resultados"),
    ],
    excludes: [L("Social media content", "Conteúdo para redes sociais", "Contenido para redes sociales"), L("Ads management", "Gestão de anúncios")],
    note: L("Month to month. Cancel with 30 days' notice.", "Mês a mês. Cancele com 30 dias de aviso.", "Mes a mes. Cancela con 30 días de aviso."),
    fees: [],
  },
  {
    id: "social-growth",
    category: "marketing",
    name: L("Social Growth", "Crescimento nas Redes"),
    summary: L("Consistent social content that builds your brand.", "Conteúdo constante nas redes para fortalecer sua marca."),
    audience: L("Businesses that want to post regularly without doing it themselves.", "Negócios que querem postar com frequência sem ter que fazer sozinhos.", "Negocios que quieren publicar seguido sin hacerlo ellos mismos."),
    price: 399,
    priceSuffix: "/month",
    featured: true,
    includes: [
      L("Everything in Digital Essentials", "Tudo do Essenciais Digitais"),
      L("12 posts per month across 2 platforms", "12 posts por mês em 2 redes sociais", "12 publicaciones al mes en 2 redes sociales"),
      L("Captions and hashtags", "Legendas e hashtags", "Textos y hashtags"),
      L("Content scheduling", "Agendamento das postagens", "Programación de publicaciones"),
      L("1 revision round per monthly batch", "1 rodada de ajustes por lote mensal", "1 ronda de cambios por lote mensual"),
    ],
    excludes: [L("Replying to comments and messages", "Responder comentários e mensagens", "Responder comentarios y mensajes"), L("Video filming", "Gravação de vídeos", "Grabación de videos"), L("Ads management", "Gestão de anúncios")],
    note: L("Month to month. Cancel with 30 days' notice.", "Mês a mês. Cancele com 30 dias de aviso.", "Mes a mes. Cancela con 30 días de aviso."),
    fees: [],
  },
  {
    id: "ads-growth",
    category: "marketing",
    name: L("Ads & Growth", "Anúncios e Crescimento"),
    summary: L("Paid ads managed to bring in new leads.", "Anúncios pagos gerenciados para trazer novos clientes."),
    audience: L("Businesses ready to invest in ads and want them managed every month.", "Negócios prontos para investir em anúncios com gestão todo mês.", "Negocios listos para invertir en anuncios con gestión cada mes."),
    price: 599,
    priceSuffix: "/month",
    includes: [
      L("Everything in Social Growth", "Tudo do Crescimento nas Redes"),
      L("Management of 1 Google Ads or Meta Ads account", "Gestão de 1 conta de Google Ads ou Meta Ads", "Gestión de 1 cuenta de Google Ads o Meta Ads"),
      L("Up to 2 active campaigns", "Até 2 campanhas ativas", "Hasta 2 campañas activas"),
      L("Campaign setup in the first month", "Configuração das campanhas no primeiro mês", "Configuración de campañas en el primer mes"),
      L("Monthly campaign optimization", "Otimização mensal das campanhas", "Optimización mensual de campañas"),
      L("Monthly ads performance report", "Relatório mensal dos anúncios", "Informe mensual de los anuncios"),
    ],
    excludes: [L("Advertising budget (paid by you to Google or Meta)", "Orçamento de anúncios (pago por você ao Google ou à Meta)", "Presupuesto de anuncios (lo pagas tú a Google o Meta)"), L("Guaranteed results", "Garantia de resultados", "Garantía de resultados")],
    note: L("Month to month. Cancel with 30 days' notice.", "Mês a mês. Cancele com 30 dias de aviso.", "Mes a mes. Cancela con 30 días de aviso."),
    fees: ["adSpend"],
  },

  // ================================================= 5. COMPLETE LAUNCH PACKAGES
  {
    id: "launch-your-business",
    category: "bundle",
    name: L("Launch Your Business", "Lance Sua Empresa"),
    summary: L("Your LLC, EIN and first website together.", "Sua LLC, EIN e primeiro site juntos."),
    audience: L("New businesses that want to be registered and online at once.", "Negócios novos que querem estar registrados e online de uma vez.", "Negocios nuevos que quieren estar registrados y en línea de una vez."),
    price: 649,
    bundleOf: ["llc-assistance", "ein-assistance", "starter-website"],
    includes: [L("LLC formation assistance", "Assistência para abertura de LLC", "Asistencia para abrir tu LLC"), L("EIN application assistance", "Assistência para EIN", "Asistencia para el EIN"), L("Starter Website", "Site Inicial")],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária")],
    fees: ["stateFiling", "einFree", "domain", "hosting"],
  },
  {
    id: "website-growth",
    category: "bundle",
    name: L("Website + Growth", "Site + Crescimento", "Sitio + Crecimiento"),
    summary: L("A full website plus your first month of marketing.", "Um site completo e o primeiro mês de marketing."),
    audience: L("Established businesses ready for a better site and steady visibility.", "Negócios já abertos prontos para um site melhor e presença constante.", "Negocios ya establecidos listos para un mejor sitio y presencia constante."),
    price: 1099,
    featured: true,
    bundleOf: ["business-website", "digital-essentials"],
    includes: [L("Business Website", "Site Empresarial"), L("1 month of Digital Essentials", "1 mês de Essenciais Digitais")],
    excludes: [],
    fees: ["domain", "hosting"],
  },
  {
    id: "launch-and-grow",
    category: "bundle",
    name: L("Launch & Grow", "Lance e Cresça"),
    summary: L("Business setup, website and social growth in one plan.", "Abertura de empresa, site e redes sociais em um só plano."),
    audience: L("New businesses that want everything handled from day one.", "Negócios novos que querem tudo resolvido desde o primeiro dia.", "Negocios nuevos que quieren todo resuelto desde el primer día."),
    price: 1399,
    priceSuffix: "+",
    bundleOf: ["llc-assistance", "ein-assistance", "business-website", "social-growth"],
    includes: [L("LLC formation assistance", "Assistência para abertura de LLC", "Asistencia para abrir tu LLC"), L("EIN application assistance", "Assistência para EIN", "Asistencia para el EIN"), L("Business Website", "Site Empresarial"), L("1 month of Social Growth", "1 mês de Crescimento nas Redes")],
    excludes: [L("Legal or tax advice", "Consultoria jurídica ou tributária")],
    fees: ["stateFiling", "einFree", "domain", "hosting"],
  },
];

/* ---------------------------------------------------------- Comparison -- */
/*
 * Rows for the interactive comparison table. Pages, revisions and timeline
 * come from the packages above automatically; edit feature rows here.
 * true = included, false = not included, Localized = a short value.
 */
export type CompareValue = boolean | Localized;
export type CompareRow = { label: Localized; values: Record<string, CompareValue> };

const W = ["starter-website", "business-website", "premium-website"] as const;
const M = ["digital-essentials", "social-growth", "ads-growth"] as const;
const row = (label: Localized, ids: readonly string[], on: boolean[]): CompareRow => ({
  label,
  values: Object.fromEntries(ids.map((id, i) => [id, on[i]])),
});

export const comparison: Partial<Record<PackageCategory, CompareRow[]>> = {
  website: [
    row(L("Mobile-responsive design", "Design adaptado para celular", "Diseño adaptado al celular"), W, [true, true, true]),
    row(L("Contact form", "Formulário de contato"), W, [true, true, true]),
    row(L("Basic on-page SEO", "SEO on-page básico", "SEO on-page básico"), W, [true, true, true]),
    row(L("Google Analytics", "Google Analytics", "Google Analytics"), W, [true, true, true]),
    row(L("Launch assistance", "Ajuda para colocar no ar", "Ayuda para publicar"), W, [true, true, true]),
    row(L("Quote request form", "Formulário de orçamento"), W, [false, true, true]),
    row(L("Google Business Profile setup assistance", "Ajuda com o Perfil da Empresa no Google", "Ayuda con el Perfil de Empresa en Google"), W, [false, true, true]),
    row(L("On-page SEO", "SEO on-page"), W, [false, true, true]),
    row(L("Blog-ready structure", "Estrutura para blog"), W, [false, true, true]),
    row(L("Custom design and functionality", "Design e funcionalidades sob medida", "Diseño y funciones a medida"), W, [false, false, true]),
    row(L("Website in up to 3 languages", "Site em até 3 idiomas", "Sitio en hasta 3 idiomas"), W, [false, false, true]),
    row(L("Booking or store integration", "Agendamento ou loja"), W, [false, false, true]),
  ],
  marketing: [
    row(L("Google Business Profile posts", "Posts no Perfil da Empresa no Google"), M, [true, true, true]),
    row(L("Monthly SEO check (up to 3 fixes)", "Revisão mensal de SEO (até 3 ajustes)", "Revisión mensual de SEO (hasta 3 ajustes)"), M, [true, true, true]),
    row(L("Monthly report", "Relatório mensal"), M, [true, true, true]),
    {
      label: L("Social posts per month", "Posts nas redes por mês", "Publicaciones en redes al mes"),
      values: { "digital-essentials": false, "social-growth": L("12 on 2 platforms", "12 em 2 redes", "12 en 2 redes"), "ads-growth": L("12 on 2 platforms", "12 em 2 redes", "12 en 2 redes") },
    },
    row(L("Captions and scheduling", "Legendas e agendamento"), M, [false, true, true]),
    {
      label: L("Ad campaigns managed", "Campanhas de anúncios gerenciadas", "Campañas de anuncios gestionadas"),
      values: { "digital-essentials": false, "social-growth": false, "ads-growth": L("Up to 2, 1 account", "Até 2, 1 conta", "Hasta 2, 1 cuenta") },
    },
    {
      label: L("Ad budget", "Orçamento de anúncios"),
      values: { "digital-essentials": false, "social-growth": false, "ads-growth": L("Paid by you to the platform", "Pago por você à plataforma") },
    },
  ],
};

/* ------------------------------------------------------------- Payment -- */
/*
 * How each package is paid. Online payment is NOT live yet: the Get Started
 * flow collects the order and Camila sends an invoice.
 *  - deposit: 50% to start, balance before launch (websites, bundles with a website)
 *  - monthly: billed every month (marketing)
 *  - full: paid in full (business assistance)
 *  - quote: custom quote first ("+" prices)
 */
export type PaymentType = "deposit" | "monthly" | "full" | "quote";
export const DEPOSIT_PERCENT = 50;

export function paymentType(pkg: Package): PaymentType {
  if (pkg.custom || pkg.priceSuffix === "+") return "quote";
  if (pkg.priceSuffix === "/month") return "monthly";
  const hasWebsite = pkg.category === "website" || (pkg.bundleOf ?? []).some((id) => getPackage(id)?.category === "website");
  return hasWebsite ? "deposit" : "full";
}

/** Which onboarding questions apply, based on what the package contains. */
export function onboardingTopics(pkg: Package) {
  const parts = [pkg.id, ...(pkg.bundleOf ?? [])].map((id) => getPackage(id)).filter((p): p is Package => Boolean(p));
  const has = (pred: (p: Package) => boolean) => parts.some(pred);
  return {
    website: has((p) => p.category === "website"),
    marketing: has((p) => p.priceSuffix === "/month"),
    ads: parts.some((p) => p.id === "ads-growth"),
    llc: parts.some((p) => p.id === "llc-assistance"),
    ein: parts.some((p) => p.id === "ein-assistance"),
    email: parts.some((p) => p.id === "business-email"),
    local: parts.some((p) => p.id === "gbp-setup" || p.id === "local-visibility"),
    social: parts.some((p) => p.id === "social-starter-kit"),
    itin: parts.some((p) => p.id === "itin-assistance"),
    cards: parts.some((p) => p.id === "business-cards"),
  };
}

export const purchasablePackages = () => packages.filter((p) => paymentType(p) !== "quote");

/* ------------------------------------------------------------- Helpers -- */

export const extraRevisionRate: number | null = null; // TODO(Camila): hourly rate in USD

export const packagesBy = (category: PackageCategory) =>
  packages.filter((p) => p.category === category);

export const getPackage = (id: string) => packages.find((p) => p.id === id);

export const feesFor = (pkg: Package) =>
  pkg.fees.map((id) => fees.find((f) => f.id === id)).filter((f): f is Fee => Boolean(f));

export const startingPrice = (category: PackageCategory, monthly?: boolean) =>
  Math.min(...packagesBy(category).filter((p) => !p.custom && (monthly === undefined || (p.priceSuffix === "/month") === monthly)).map((p) => p.price));

/** What the bundle's parts would cost bought one by one (null if not a bundle). */
export function bundleValue(pkg: Package): number | null {
  if (!pkg.bundleOf?.length) return null;
  const sum = pkg.bundleOf.reduce((s, id) => s + (getPackage(id)?.price ?? 0), 0);
  return sum > pkg.price ? sum : null;
}

/** Monthly plans vs one-time services (used to split the Grow tab). */
export const isMonthly = (pkg: Package) => pkg.priceSuffix === "/month";

export function formatPrice(pkg: Pick<Package, "price" | "priceSuffix" | "custom">, locale: "en" | "pt" | "es") {
  if (pkg.custom) return { en: "Custom quote", pt: "Sob orçamento", es: "Cotización a medida" }[locale];
  const amount = new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", {
    style: "currency",
    currency: "USD",
    currencyDisplay: locale === "pt" ? "symbol" : "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(pkg.price);
  if (pkg.priceSuffix === "+") return `${amount}+`;
  if (pkg.priceSuffix === "/month") return `${amount}${{ en: "/month", pt: "/mês", es: "/mes" }[locale]}`;
  return amount;
}
