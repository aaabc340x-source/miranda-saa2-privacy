// Configuracao centralizada: edite bots, moedas e tag de rastreio aqui
const CONFIG = {
  sourceTag: "ig_miranda_saa2",
  offerMinutes: 15,
  botsByLang: {
    pt: "samirandaa1_bot",
    en: "samirandaa1_en_bot",
    es: "samirandaa1_en_bot",
  },
  pricesByLang: {
    pt: {
      vitalicio_old: "R$ 59,90",
      vitalicio: "R$ 27,98",
      mensal: "R$ 14,97",
      semanal: "R$ 5,97",
    },
    en: {
      vitalicio_old: "€39.90",
      vitalicio: "€16.99",
      mensal: "€8.99",
      semanal: "€3.99",
    },
    en_us: {
      vitalicio_old: "$44.90",
      vitalicio: "$19.99",
      mensal: "$9.99",
      semanal: "$4.99",
    },
    en_gb: {
      vitalicio_old: "£34.90",
      vitalicio: "£14.99",
      mensal: "£7.99",
      semanal: "£3.49",
    },
    es: {
      vitalicio_old: "€39.90",
      vitalicio: "€16.99",
      mensal: "€8.99",
      semanal: "€3.99",
    },
  },
};

const TRANSLATIONS = {
  pt: {
    htmlLang: "pt-BR",
    pageTitle: "Sabrina Miranda (@miranda_saa2) · Privado",
    onlineNow: "Online",
    heroBadge: "🔥 598 mídias sem censura",
    seePlansBtn: "Ver planos",
    joinVipBtn: "Entrar no VIP",
    handleSub: "@miranda_saa2 · São Paulo 🇧🇷🇨🇴 · Responde em até 3 min",
    profileBio:
      "Oi amor… aqui é o meu cantinho sem filtro 🙈 Tudo o que eu não consigo postar no Instagram eu solto aqui — vídeos completos no quarto depois que volto da noite, sem corte e sem frescura.",
    statPosts: "Posts",
    statPhotos: "Fotos",
    statVideos: "Vídeos",
    statSubs: "Assinantes",
    statLikes: "Curtidas",
    trust1: "⚡ Liberação na hora",
    trust2: "🔒 Fatura discreta",
    trust3: "🎬 Vídeos completos",
    urgencyText: "🎄 Especial de Natal · ativo por",
    plansHeading: "Escolha seu acesso VIP",
    plansSub: "Você recebe o link do grupo privado segundos após confirmar",
    plan1Badge: "🎄 ESPECIAL DE NATAL · ECONOMIZE 55%",
    plan1Title: "VIP Vitalício + Pack Bônus Natal",
    plan1Desc: "Acesso para sempre · 598 mídias + ensaio natalino exclusivo",
    plan1Period: "pagamento único",
    plan1Cta: "🔓 Liberar acesso vitalício agora",
    plan2Title: "Mensal VIP (30 dias)",
    plan2Tag: "Popular",
    plan2Desc: "Tudo liberado + vídeos novos toda semana",
    plan2Period: "/ 30 dias",
    plan3Title: "Teste VIP (7 Dias)",
    plan3Desc: "Pra entrar hoje, me conhecer de perto e ver se gosta",
    plan3Period: "/ 7 dias",
    tabPosts: "Postagens",
    tabVideos: "Vídeos",
    tabPhotos: "Fotos",
    post1Time: "há 42 min · Só para assinantes",
    badgeNew: "NOVO",
    post1Caption:
      "Cheguei da balada às 4h da manhã e não consegui dormir… deixei o celular apoiado no espelho e gravei 14 minutos inteiros sem cortar nada 🙈🔥",
    post1Meta: "🎬 Vídeo completo · 14:22 min",
    post1Comments: "💬 96 comentários",
    post2Time: "Ontem às 23:18 · Ensaio fita vermelha",
    post2Caption:
      "Vocês ficaram pedindo pra ver a versão sem a fita vermelha… soltei as 18 fotos completas aqui dentro 👀💋",
    post2Meta: "📸 18 fotos sem censura",
    post2Comments: "💬 184 comentários",
    post3Time: "há 2 dias · Pós-treino",
    post3Caption:
      "Voltei do treino suada e fui direto pro banho com o tripé ligado… deixei bem pertinho e com o áudio aberto 😮‍💨",
    post3Meta: "🎬 Vídeo no banho · 09:47 min",
    post3Comments: "💬 219 comentários",
    unlockTap: "Toque para desbloquear",
    hiwHeading: "Como você recebe o acesso",
    hiwBadge: "✅ Automático 24h",
    hiw1Title: "Escolha seu plano acima",
    hiw1Desc: "Você vai direto pro nosso bot oficial verificado no Telegram.",
    hiw2Title: "Pagamento rápido e discreto",
    hiw2Desc: "PIX ou Cartão sem nada explícito na fatura do banco.",
    hiw3Title: "Link VIP liberado na hora",
    hiw3Desc: "Assim que aprova, o bot envia o acesso privado automaticamente.",
    proofHeading: "Quem já entrou comenta",
    proofVerified: "Assinante verificado",
    proof1Badge: "VIP Vitalício",
    proof1Text:
      '"Melhor VIP que já entrei. Libera na hora no Telegram e ela mostra tudo de verdade, sem surpresa lá dentro."',
    proof2Badge: "Mensal VIP",
    proof2Text:
      '"Estás riquísima 🔥 vídeos completos de verdad y calidad brutal, valió cada centavo."',
    proof3Badge: "VIP Vitalício",
    proof3Text:
      '"Paguei e em 5 segundos o link já caiu no meu Telegram. Conteúdo absurdo, mostra tudo mesmo 😮‍💨"',
    proof4Badge: "VIP Vitalício",
    proof4Text:
      '"Zero enrolação, os vídeos do pós-evento e do chuveiro já estão todos lá dentro liberados."',
    faqHeading: "Dúvidas rápidas",
    faq1Q: "Como recebo o acesso depois de pagar?",
    faq1A:
      "Assim que você escolhe o plano, nosso bot oficial no Telegram gera o pagamento e envia o link exclusivo do canal VIP automaticamente em segundos.",
    faq2Q: "O nome aparece na fatura do cartão ou extrato?",
    faq2A:
      "Não. A cobrança aparece de forma discreta como serviço digital, sem mencionar conteúdo adulto ou meu nome.",
    faq3Q: "Preciso pagar algo a mais depois de entrar?",
    faq3A:
      "Não. Todo o acervo de 598 mídias já fica liberado no seu plano escolhido.",
    footerText: "Conteúdo exclusivo para maiores de 18 anos (+18) · Sabrina Miranda",
    stickyTitle: "VIP Vitalício",
    stickySub: "598 mídias · Acesso na hora",
    stickyBtn: "🔓 Desbloquear VIP",
    modalTag: "CONTEÚDO PRIVADO",
    modalDesc:
      "Esse conteúdo já está lá dentro do meu canal privado. Escolhe seu acesso abaixo que eu te mando o link na hora pelo Telegram:",
    modalTitle1: "Vídeo completo · 14:22 min (1080p)",
    modalTitle2: "Álbum exclusivo · 18 fotos sem censura",
    modalTitle3: "Vídeo no banho · 09:47 min (4K)",
    modalBtnVitalicio: "👑 Quero o Vitalício + Pack Secreto ({price})",
    modalBtnMensal: "🔥 Entrar no Mensal 30 dias ({price})",
  },
  en: {
    htmlLang: "en",
    pageTitle: "Sabrina Miranda (@miranda_saa2) · Private",
    onlineNow: "Online",
    heroBadge: "🔥 598 uncensored media",
    seePlansBtn: "See plans",
    joinVipBtn: "Join VIP",
    handleSub: "@miranda_saa2 · São Paulo 🇧🇷🇨🇴 · Replies within 3 min",
    profileBio:
      "Hey love… this is my unfiltered corner 🙈 Everything Instagram won't let me post goes straight here — full late-night bedroom videos when I get home, uncut and real.",
    statPosts: "Posts",
    statPhotos: "Photos",
    statVideos: "Videos",
    statSubs: "Subscribers",
    statLikes: "Likes",
    trust1: "⚡ Instant access",
    trust2: "🔒 Discreet billing",
    trust3: "🎬 Full uncut videos",
    urgencyText: "🎄 Holiday Special · active for",
    plansHeading: "Choose your VIP access",
    plansSub: "You get the private group link seconds after confirming",
    plan1Badge: "🎄 HOLIDAY SPECIAL · SAVE 58%",
    plan1Title: "Lifetime VIP + Holiday Bonus",
    plan1Desc: "Forever access · 598 media + exclusive December shoot",
    plan1Period: "one-time payment",
    plan1Cta: "🔓 Unlock lifetime access now",
    plan2Title: "Monthly VIP (30 days)",
    plan2Tag: "Popular",
    plan2Desc: "Full feed unlocked + new videos every week",
    plan2Period: "/ 30 days",
    plan3Title: "7-Day Pass",
    plan3Desc: "Jump in today, get to know me up close and see for yourself",
    plan3Period: "/ 7 days",
    tabPosts: "Posts",
    tabVideos: "Videos",
    tabPhotos: "Photos",
    post1Time: "42m ago · Subscribers only",
    badgeNew: "NEW",
    post1Caption:
      "Got back from the club at 4am and couldn't sleep… propped my phone against the mirror and recorded 14 full minutes with zero cuts 🙈🔥",
    post1Meta: "🎬 Full video · 14:22 min",
    post1Comments: "💬 96 comments",
    post2Time: "Yesterday at 11:18 PM · Red ribbon shoot",
    post2Caption:
      "You kept asking for the version without the red ribbon… just dropped all 18 full photos inside 👀💋",
    post2Meta: "📸 18 uncensored photos",
    post2Comments: "💬 184 comments",
    post3Time: "2 days ago · Post-workout",
    post3Caption:
      "Came home sweaty from the gym and went straight into the shower with the tripod on… super close up with audio on 😮‍💨",
    post3Meta: "🎬 Shower video · 09:47 min",
    post3Comments: "💬 219 comments",
    unlockTap: "Tap to unlock",
    hiwHeading: "How you get access",
    hiwBadge: "✅ Instant 24/7",
    hiw1Title: "Pick your plan above",
    hiw1Desc: "You go straight to our official verified Telegram bot.",
    hiw2Title: "Fast & discreet checkout",
    hiw2Desc: "Card or Apple/Google Pay with zero adult terms on your statement.",
    hiw3Title: "VIP link sent right away",
    hiw3Desc: "As soon as it confirms, the bot sends your private invite automatically.",
    proofHeading: "What members say",
    proofVerified: "Verified member",
    proof1Badge: "Lifetime VIP",
    proof1Text:
      '"Best VIP I have joined. Instant Telegram access and she actually shows everything with zero hidden fees inside."',
    proof2Badge: "Monthly VIP",
    proof2Text:
      '"You are gorgeous 🔥 real full videos and insane quality, worth every cent."',
    proof3Badge: "Lifetime VIP",
    proof3Text:
      '"Paid and got the Telegram invite in 5 seconds. Actually uncensored and shows it all 😮‍💨"',
    proof4Badge: "Lifetime VIP",
    proof4Text:
      '"No BS at all, the after-party and shower videos are all unlocked right inside."',
    faqHeading: "Quick questions",
    faq1Q: "How do I get access after paying?",
    faq1A:
      "Right after picking your plan, our official Telegram bot processes checkout and sends your private VIP channel link automatically in seconds.",
    faq2Q: "Will anything show on my bank statement?",
    faq2A:
      "No. The charge appears discreetly as a digital service, with zero mention of adult content or my name.",
    faq3Q: "Do I have to pay extra once inside?",
    faq3A:
      "No. The entire 598-media archive is already unlocked with your plan.",
    footerText: "Exclusive 18+ content · Sabrina Miranda",
    stickyTitle: "Lifetime VIP",
    stickySub: "598 media · Instant access",
    stickyBtn: "🔓 Unlock VIP",
    modalTag: "PRIVATE CONTENT",
    modalDesc:
      "This post is already waiting inside my private channel. Pick your pass below and I'll send your Telegram link right away:",
    modalTitle1: "Full video · 14:22 min (1080p)",
    modalTitle2: "Exclusive set · 18 uncensored photos",
    modalTitle3: "Shower video · 09:47 min (4K)",
    modalBtnVitalicio: "👑 Get Lifetime + Secret Pack ({price})",
    modalBtnMensal: "🔥 Join Monthly 30 days ({price})",
  },
  es: {
    htmlLang: "es",
    pageTitle: "Sabrina Miranda (@miranda_saa2) · Privado",
    onlineNow: "En línea",
    heroBadge: "🔥 598 archivos sin censura",
    seePlansBtn: "Ver planes",
    joinVipBtn: "Entrar al VIP",
    handleSub: "@miranda_saa2 · São Paulo 🇧🇷🇨🇴 · Responde en hasta 3 min",
    profileBio:
      "Hola amor… este es mi rincón sin filtro 🙈 Todo lo que Instagram no me deja subir lo suelto aquí — videos completos en mi cuarto cuando vuelvo de noche, sin cortes.",
    statPosts: "Posts",
    statPhotos: "Fotos",
    statVideos: "Videos",
    statSubs: "Suscriptores",
    statLikes: "Me gusta",
    trust1: "⚡ Acceso inmediato",
    trust2: "🔒 Cobro discreto",
    trust3: "🎬 Videos completos",
    urgencyText: "🎄 Especial de Navidad · activo por",
    plansHeading: "Elige tu acceso VIP",
    plansSub: "Recibes el enlace del canal privado segundos después de confirmar",
    plan1Badge: "🎄 ESPECIAL NAVIDAD · AHORRA 58%",
    plan1Title: "VIP Vitalicio + Bonus Navidad",
    plan1Desc: "Acceso para siempre · 598 archivos + sesión navideña",
    plan1Period: "pago único",
    plan1Cta: "🔓 Desbloquear acceso vitalicio ahora",
    plan2Title: "Mensual VIP (30 días)",
    plan2Tag: "Popular",
    plan2Desc: "Todo desbloqueado + videos nuevos cada semana",
    plan2Period: "/ 30 días",
    plan3Title: "Pase 7 Días",
    plan3Desc: "Para entrar hoy, conocerme de cerca y comprobarlo",
    plan3Period: "/ 7 días",
    tabPosts: "Posts",
    tabVideos: "Videos",
    tabPhotos: "Fotos",
    post1Time: "hace 42 min · Solo suscriptores",
    badgeNew: "NUEVO",
    post1Caption:
      "Llegué de fiesta a las 4am y no podía dormir… apoyé el celular en el espejo y grabé 14 minutos enteros sin cortar nada 🙈🔥",
    post1Meta: "🎬 Video completo · 14:22 min",
    post1Comments: "💬 96 comentarios",
    post2Time: "Ayer a las 23:18 · Sesión cinta roja",
    post2Caption:
      "Tanto me pidieron la versión sin la cinta roja… acabo de subir las 18 fotos completas aquí dentro 👀💋",
    post2Meta: "📸 18 fotos sin censura",
    post2Comments: "💬 184 comentarios",
    post3Time: "hace 2 días · Post-entreno",
    post3Caption:
      "Volví del gym sudada y me metí directo a la ducha con el trípode… bien cerquita y con el audio abierto 😮‍💨",
    post3Meta: "🎬 Video en la ducha · 09:47 min",
    post3Comments: "💬 219 comentarios",
    unlockTap: "Toca para desbloquear",
    hiwHeading: "Cómo recibes el acceso",
    hiwBadge: "✅ Automático 24h",
    hiw1Title: "Elige tu plan arriba",
    hiw1Desc: "Vas directo a nuestro bot oficial verificado en Telegram.",
    hiw2Title: "Pago rápido y discreto",
    hiw2Desc: "Tarjeta sin mención de contenido adulto en tu estado de cuenta.",
    hiw3Title: "Enlace VIP al instante",
    hiw3Desc: "Al confirmarse, el bot te envía el acceso privado automáticamente.",
    proofHeading: "Lo que dicen quienes entraron",
    proofVerified: "Suscriptor verificado",
    proof1Badge: "VIP Vitalicio",
    proof1Text:
      '"El mejor VIP al que me he unido. Acceso inmediato en Telegram y de verdad muestra todo sin cobros ocultos."',
    proof2Badge: "Mensual VIP",
    proof2Text:
      '"Estás riquísima 🔥 videos completos de verdad y calidad brutal, valió cada centavo."',
    proof3Badge: "VIP Vitalicio",
    proof3Text:
      '"Pagué y en 5 segundos ya tenía el enlace en Telegram. Contenido brutal y sin censura 😮‍💨"',
    proof4Badge: "VIP Vitalicio",
    proof4Text:
      '"Cero rodeos, los videos después de la fiesta y en la ducha ya están todos desbloqueados."',
    faqHeading: "Dudas rápidas",
    faq1Q: "¿Cómo recibo el acceso después de pagar?",
    faq1A:
      "En cuanto eliges tu plan, nuestro bot oficial en Telegram procesa el pago y te envía el enlace exclusivo del canal VIP en segundos.",
    faq2Q: "¿Aparece el nombre en mi tarjeta o estado de cuenta?",
    faq2A:
      "No. El cobro aparece de forma discreta como servicio digital, sin mencionar contenido adulto ni mi nombre.",
    faq3Q: "¿Tengo que pagar algo extra al entrar?",
    faq3A:
      "No. Todo el archivo de 598 fotos y videos ya queda desbloqueado en tu plan.",
    footerText: "Contenido exclusivo para mayores de 18 años (+18) · Sabrina Miranda",
    stickyTitle: "VIP Vitalicio",
    stickySub: "598 archivos · Acceso inmediato",
    stickyBtn: "🔓 Desbloquear VIP",
    modalTag: "CONTENIDO PRIVADO",
    modalDesc:
      "Este contenido ya está dentro de mi canal privado. Elige tu acceso abajo y te envío el enlace al instante por Telegram:",
    modalTitle1: "Video completo · 14:22 min (1080p)",
    modalTitle2: "Álbum exclusivo · 18 fotos sin censura",
    modalTitle3: "Video en la ducha · 09:47 min (4K)",
    modalBtnVitalicio: "👑 Quiero el Vitalicio + Pack Secreto ({price})",
    modalBtnMensal: "🔥 Entrar al Mensual 30 días ({price})",
  },
};

function detectLanguage() {
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang && TRANSLATIONS[urlLang]) return urlLang;

  const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
  for (const raw of browserLangs) {
    const code = raw.toLowerCase().split("-")[0];
    if (TRANSLATIONS[code]) return code;
  }
  return "en";
}

let currentLang = detectLanguage();
let currentModalKey = "modalTitle1";

function buildBotUrl(planSlug) {
  const bot = CONFIG.botsByLang[currentLang] || CONFIG.botsByLang.en;
  const startParam = `${CONFIG.sourceTag}_${currentLang}_${planSlug}`;
  return `https://t.me/${bot}?start=${encodeURIComponent(startParam)}`;
}

function getRegionPrices(lang) {
  if (lang === "en") {
    const raw = (navigator.languages?.[0] || navigator.language || "").toLowerCase();
    if (raw === "en-us") return CONFIG.pricesByLang.en_us;
    if (raw === "en-gb") return CONFIG.pricesByLang.en_gb;
  }
  return CONFIG.pricesByLang[lang] || CONFIG.pricesByLang.en;
}

function applyLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "en";
  const dict = TRANSLATIONS[currentLang];
  const prices = getRegionPrices(currentLang);

  document.documentElement.lang = dict.htmlLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-price]").forEach((el) => {
    const key = el.getAttribute("data-price");
    if (prices[key]) el.textContent = prices[key];
  });

  const modalBtnVit = document.getElementById("modal-btn-vitalicio");
  const modalBtnMen = document.getElementById("modal-btn-mensal");
  if (modalBtnVit) modalBtnVit.textContent = dict.modalBtnVitalicio.replace("{price}", prices.vitalicio);
  if (modalBtnMen) modalBtnMen.textContent = dict.modalBtnMensal.replace("{price}", prices.mensal);

  const modalTitle = document.getElementById("modal-title");
  if (modalTitle && dict[currentModalKey]) modalTitle.textContent = dict[currentModalKey];

  document.querySelectorAll("[data-bot-link]").forEach((el) => {
    const planSlug = el.getAttribute("data-bot-link") || "vip";
    el.setAttribute("href", buildBotUrl(planSlug));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

// Apply initial detected language
applyLanguage(currentLang);

// Countdown timer
const timerEl = document.getElementById("countdown-timer");
if (timerEl) {
  const STORAGE_KEY = "vip_offer_deadline";
  let deadline = Number(sessionStorage.getItem(STORAGE_KEY));
  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + CONFIG.offerMinutes * 60 * 1000;
    sessionStorage.setItem(STORAGE_KEY, String(deadline));
  }

  const updateTimer = () => {
    const diff = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    const mins = String(Math.floor(diff / 60)).padStart(2, "0");
    const secs = String(diff % 60).padStart(2, "0");
    timerEl.textContent = `${mins}:${secs}`;
    if (diff === 0) {
      deadline = Date.now() + CONFIG.offerMinutes * 60 * 1000;
      sessionStorage.setItem(STORAGE_KEY, String(deadline));
    }
  };

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Feed tabs filter
const tabBtns = document.querySelectorAll(".tab-btn");
const postCards = document.querySelectorAll(".post-card");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    tabBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    postCards.forEach((card) => {
      const type = card.getAttribute("data-type");
      card.hidden = filter !== "all" && type !== filter;
    });
  });
});

// Bottom-Sheet Modal
const modal = document.getElementById("unlock-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");

document.querySelectorAll("[data-open-modal-key]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    currentModalKey = trigger.getAttribute("data-open-modal-key") || "modalTitle1";
    const dict = TRANSLATIONS[currentLang];
    if (modalTitle && dict[currentModalKey]) {
      modalTitle.textContent = dict[currentModalKey];
    }
    if (modal) modal.hidden = false;
  });
});

if (modalClose && modal) {
  modalClose.addEventListener("click", () => {
    modal.hidden = true;
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });
}

// Sticky CTA on scroll
const stickyCta = document.getElementById("sticky-cta");
window.addEventListener(
  "scroll",
  () => {
    if (!stickyCta) return;
    stickyCta.classList.toggle("visible", window.scrollY > 360);
  },
  { passive: true }
);

// Live Sales Pop-up Toasts (multi-language, shuffled per visitor, randomized intervals)
const LIVE_SALES_EVENTS = {
  pt: [
    { icon: "🎄", name: "Juarez acabou de assinar", sub: "VIP Vitalício + Pack Bônus Natal · agora mesmo" },
    { icon: "💬", name: "lucas_k comentou", sub: '"Você é muito gostosa, vale cada centavo 😮‍💨"' },
    { icon: "🔥", name: "Rafael M. entrou no VIP", sub: "Mensal VIP (30 dias) · há 14 segundos" },
    { icon: "👑", name: "Bruno C. garantiu o Vitalício", sub: "VIP Vitalício + Pack Bônus Natal · há poucos segundos" },
    { icon: "💬", name: "thiago_sp avaliou 5★", sub: '"Libera na hora no Telegram e mostra tudo sem censura"' },
    { icon: "⚡", name: "Marcelo_rj entrou no VIP", sub: "Teste VIP (7 Dias) · agora mesmo" },
    { icon: "🎄", name: "Daniel.S garantiu o Vitalício", sub: "VIP Vitalício + Pack Bônus Natal · há 38 segundos" },
    { icon: "💬", name: "pedro_011 comentou", sub: '"Ensaio da fita vermelha tá absurdo 🔥"' },
    { icon: "🔥", name: "Felipe_bh entrou no VIP", sub: "Mensal VIP (30 dias) · há 1 minuto" },
    { icon: "👑", name: "Gustavo_pr acabou de assinar", sub: "VIP Vitalício + Pack Bônus Natal · agora mesmo" },
  ],
  en: [
    { icon: "🎄", name: "Juarez just subscribed", sub: "Lifetime VIP + Holiday Bonus · just now" },
    { icon: "💬", name: "Alex_94 commented", sub: '"You\'re so hot 😮‍💨 actually shows everything uncensored"' },
    { icon: "🔥", name: "Liam T. joined VIP", sub: "Monthly VIP (30 days) · 14 seconds ago" },
    { icon: "👑", name: "Chris_UK unlocked Lifetime", sub: "Lifetime VIP + Holiday Bonus · a few seconds ago" },
    { icon: "💬", name: "Benny rated 5★", sub: '"Instant Telegram invite & full uncut videos 🔥"' },
    { icon: "⚡", name: "Noah_nyc joined VIP", sub: "7-Day Pass · just now" },
    { icon: "🎄", name: "D.Miller unlocked Lifetime", sub: "Lifetime VIP + Holiday Bonus · 38 seconds ago" },
    { icon: "💬", name: "Marcus commented", sub: '"The red ribbon set inside is insane 👀"' },
    { icon: "🔥", name: "Ethan_la joined VIP", sub: "Monthly VIP (30 days) · 1 min ago" },
    { icon: "👑", name: "Jake_tx just subscribed", sub: "Lifetime VIP + Holiday Bonus · just now" },
  ],
  es: [
    { icon: "🎄", name: "Juarez acaba de suscribirse", sub: "VIP Vitalicio + Bonus Navidad · ahora mismo" },
    { icon: "💬", name: "Carlos_mx comentó", sub: '"Estás riquísima 😍 muestra todo sin censura"' },
    { icon: "🔥", name: "Mateo_arg entró al VIP", sub: "Mensual VIP (30 días) · hace 14 segundos" },
    { icon: "👑", name: "DiegoR desbloqueó Vitalicio", sub: "VIP Vitalicio + Bonus Navidad · hace pocos segundos" },
    { icon: "💬", name: "Santi_98 valoró 5★", sub: '"Acceso al instante en Telegram y videos completos 🔥"' },
    { icon: "⚡", name: "Javier_cl entró al VIP", sub: "Pase 7 Días · ahora mismo" },
    { icon: "🎄", name: "Andres_co desbloqueó Vitalicio", sub: "VIP Vitalicio + Bonus Navidad · hace 38 segundos" },
    { icon: "💬", name: "Luis_med comentó", sub: '"La sesión sin la cinta roja está brutal 👀"' },
    { icon: "🔥", name: "Pablo_es entró al VIP", sub: "Mensual VIP (30 días) · hace 1 min" },
    { icon: "👑", name: "Nico_uy acaba de suscribirse", sub: "VIP Vitalicio + Bonus Navidad · ahora mismo" },
  ],
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const toastEl = document.getElementById("live-toast");
const toastIcon = toastEl?.querySelector(".toast-avatar-dot");
const toastTitle = document.getElementById("toast-title");
const toastSub = document.getElementById("toast-sub");

let shuffledQueues = {
  pt: shuffleArray(LIVE_SALES_EVENTS.pt),
  en: shuffleArray(LIVE_SALES_EVENTS.en),
  es: shuffleArray(LIVE_SALES_EVENTS.es),
};
let toastIndex = 0;
let toastHideTimer = null;
let toastNextTimer = null;

function showNextSaleToast() {
  if (!toastEl || !toastTitle || !toastSub) return;
  const queue = shuffledQueues[currentLang] || shuffledQueues.en;
  if (toastIndex >= queue.length) {
    shuffledQueues[currentLang] = shuffleArray(LIVE_SALES_EVENTS[currentLang] || LIVE_SALES_EVENTS.en);
    toastIndex = 0;
  }
  const item = shuffledQueues[currentLang][toastIndex];
  toastIndex += 1;

  if (toastIcon) toastIcon.textContent = item.icon || "🔥";
  toastTitle.textContent = item.name;
  toastSub.textContent = item.sub;
  toastEl.hidden = false;
  requestAnimationFrame(() => toastEl.classList.add("show"));

  const visibleMs = 3600 + Math.floor(Math.random() * 1600);
  clearTimeout(toastHideTimer);
  toastHideTimer = setTimeout(() => {
    toastEl.classList.remove("show");
    setTimeout(() => {
      toastEl.hidden = true;
    }, 300);
  }, visibleMs);

  const nextDelay = 5500 + Math.floor(Math.random() * 7500);
  clearTimeout(toastNextTimer);
  toastNextTimer = setTimeout(showNextSaleToast, nextDelay);
}

const initialDelay = 1600 + Math.floor(Math.random() * 2400);
toastNextTimer = setTimeout(showNextSaleToast, initialDelay);
