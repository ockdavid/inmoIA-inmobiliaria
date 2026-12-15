/* =========================================================================
   InmoIA — i18n (ES / EN / ZH). Patrón IIFE, sin dependencias.
   Traduce todos los elementos con [data-i18n] y los placeholders [data-i18n-ph].
   Recuerda el idioma elegido en localStorage.
   ⚠️ Traducciones EN/ZH generadas automáticamente: conviene una revisión nativa.
   ========================================================================= */
(function () {
  "use strict";

  var T = {
    es: {
      _title: "InmoIA · Vende tu casa en toda España con valoración por IA en 24 h",
      skip: "Saltar al formulario de valoración",
      nav_como: "Cómo funciona", nav_porque: "Por qué InmoIA", nav_zonas: "Zonas",
      nav_financiacion: "Financiación",
      nav_opiniones: "Opiniones", nav_faq: "Preguntas", cta_header: "Valoración gratis",
      hero_eyebrow: "Inmobiliaria digital · Toda España",
      hero_title: "Vendemos tu vivienda al <em>mejor precio</em>, en toda España.",
      hero_sub: "Valoración con inteligencia artificial en 24 h y un agente que conoce tu zona. Gratis, sin compromiso, y solo cobramos si vendemos.",
      hero_p1: "Valoración con IA en 24 h", hero_p2: "0 € por adelantado", hero_p3: "Comisión solo si vendemos",
      form_title: "¿Cuánto vale tu casa? Hoy lo sabes.",
      f_nombre: "Nombre", f_telefono: "Teléfono", f_email: "Email", f_opcional: "(opcional)",
      f_zona: "Zona de interés",
      f_prefijo: "Prefijo del país", f_mensaje: "¿Algo más que debamos saber?",
      ph_nombre: "Tu nombre", ph_email: "tucorreo@email.com", ph_zona: "Ej. Valencia, barrio de Ruzafa",
      ph_mensaje: "Ej. no quiero vender, busco comprar",
      check: 'He leído y acepto la <a href="privacidad.html" target="_blank" rel="noopener">política de privacidad</a>.',
      btn_pedir: "Pedir valoración gratis", btn_whatsapp: "Prefiero hablar por WhatsApp",
      form_foot: "Gratis y sin compromiso · Respondemos en menos de 24 h.",
      form_success: "¡Gracias! Te contactamos enseguida. Si quieres acelerar, escríbenos por WhatsApp.",
      stat1_t: "para tu valoración", stat2_t: "por adelantado",
      stat3_n: "Solo al vender", stat3_t: "cobramos comisión", stat4_n: "Agente local", stat4_t: "en tu zona",
      proc_eyebrow: "El proceso", proc_title: "Vender tu casa, en tres pasos sencillos.",
      step1_h: "Pides tu valoración", step1_p: "Rellena tres datos. Nuestra IA cruza miles de operaciones reales de tu zona para estimar el precio de tu vivienda.",
      step2_h: "Afinamos en persona", step2_p: "Un agente local de nuestra red visita la vivienda, ajusta el precio al detalle y diseña contigo el plan de venta.",
      step3_h: "Vendemos y cobras", step3_p: "Publicamos, filtramos compradores y te acompañamos hasta la firma. Solo cobramos si vendes.",
      why_eyebrow: "Por qué InmoIA", why_title: "Datos que no se equivocan, criterio que sí entiende tu casa.",
      why_p: "La inteligencia artificial pone el precio justo desde el primer día: ni tan alto que tu casa se quede meses sin venderse, ni tan bajo que pierdas dinero. El agente local aporta lo que ningún algoritmo ve: el estado real, la luz, las vistas, el barrio.",
      why_f1: "Valoración con inteligencia artificial en 24 h", why_f2: "Fotografía y anuncios profesionales",
      why_f3: "Publicación en los principales portales", why_f4: "Filtrado de compradores reales",
      why_f5: "Acompañamiento legal hasta la firma", why_btn: "Quiero mi valoración",
      zonas_eyebrow: "Dónde trabajamos", zonas_title: "Trabajamos en toda España.",
      zonas_lead: "Empezamos en Madrid, donde está nuestra sede. Hoy valoramos y vendemos en todo el país con una red de agentes colaboradores locales: tú tratas siempre con InmoIA, y alguien que conoce tu calle, tus precios y tus compradores visita la vivienda.",
      zona1_h: "Madrid",
      zona1_p: "Nuestra sede. La capital y su área metropolitana, barrio a barrio.",
      zona2_h: "Grandes ciudades",
      zona2_p: "Mercados con mucha demanda y mucha competencia, donde fijar bien el precio marca la diferencia.",
      zona3_h: "Ciudades medianas y pueblos",
      zona3_p: "Donde hay menos viviendas comparables, el dato y el agente local pesan todavía más.",
      zonas_extra: "Valoramos y vendemos en todas las comunidades:",
      op_eyebrow: "Opiniones", op_title: "Lo que dicen quienes ya han confiado en nosotros.",
      op_tp_txt: "Nuestras <strong>5 opiniones</strong> en Trustpilot son de 5 estrellas. TrustScore 4,1 sobre 5.",
      op_tp_cta: "Verlas en Trustpilot",
      // ⚠️ Reseñas REALES de Trustpilot (perfil inmoia.pro). Texto literal del autor.
      // No inventar, no editar el contenido. En EN/ZH se traduce, no se reescribe.
      testi1_q: "«Muy feliz con la gestión de David, estuvo atento todo el tiempo y con mucha disposición a responder nuestras dudas. Actualmente vivo en una habitación increíble, en una gran ubicación y con compañeros espectaculares. Gracias David por ayudarnos a encontrar el sitio ideal para vivir en Madrid.»",
      testi1_c: "Alejandra Moreno · Trustpilot, agosto 2026",
      testi2_q: "«Muy contento con la atención y el profesionalismo de David, me ayudo a conseguir una habitacion para mi primo que venía de Barcelona. Muy atento y profesional. Totalmente recomendable para los que estén buscando un buen alojamiento.»",
      testi2_c: "Sebastián Cardona · Trustpilot, agosto 2026",
      testi3_q: "«Una experiencia increíble, excelente casa y lugar, estoy contenta con mi nuevo hogar y mis compañeros.»",
      testi3_c: "María José Díaz Guao · Trustpilot, agosto 2026",
      testi4_q: "«David es un profesional confiable y desde el primer momento me ayudó con todas las dudas que tenía sobre el piso que alquilé.»",
      testi4_c: "Leonardo Alonso · Trustpilot, agosto 2026",
      testi5_q: "«Sin duda la mejor inmobiliaria, ahora vivo en un buen lugar y muy tranquilo, estoy muy a gusto.»",
      testi5_c: "Kami Luna · Trustpilot, agosto 2026",
      faq_eyebrow: "Preguntas frecuentes", faq_title: "Lo que todo propietario quiere saber.",
      faq1_q: "¿Cuánto cuesta la valoración?", faq1_a: "Nada. Es totalmente gratuita y sin ningún compromiso. Te damos una primera estimación con IA en 24 h y, si quieres, la afinamos con una visita.",
      faq2_q: "¿Cuándo y cuánto cobráis?", faq2_a: "Solo cobramos si vendemos tu vivienda: una comisión sobre el precio final de venta. Cero euros por adelantado y cero riesgo para ti.",
      faq3_q: "¿Qué es exactamente la «valoración con IA»?", faq3_a: "Un modelo que analiza operaciones reales y las características de tu vivienda para estimar su precio de mercado. Después, un agente local lo ajusta en persona.",
      faq4_q: "¿En qué zonas trabajáis?", faq4_a: "En toda España. Nuestra sede está en Madrid y en el resto del país trabajamos con agentes colaboradores locales que visitan tu vivienda. Escríbenos estés donde estés.",
      faq5_q: "¿Tengo que firmar exclusiva?", faq5_a: "Te explicamos todas las opciones. La exclusiva nos permite invertir más en vender tu casa (fotos, campaña, portales), pero la decisión siempre es tuya.",
      fin_eyebrow: "¿Vas a comprar?", fin_title: "También te ayudamos a financiar tu compra.",
      fin_lead: "Trabajamos con brokers hipotecarios de confianza. Te ponemos en contacto para que consigas buenas condiciones, sin tener que ir banco por banco.",
      fin_f1_h: "Comparan los bancos por ti", fin_f1_p: "Presentan tu perfil a varias entidades a la vez y te traen las mejores ofertas, sin que repitas papeleo.",
      fin_f2_h: "Mejores condiciones", fin_f2_p: "Según tu perfil, pueden conseguir mejor tipo de interés, más financiación y menos productos vinculados.",
      fin_f3_h: "Menos papeleo, más rápido", fin_f3_p: "Un solo expediente y acompañamiento hasta la firma en notaría. Tú decides siempre.",
      fin_btn: "Pregúntanos por la financiación",
      fin_note: "InmoIA no es intermediario de crédito: te ponemos en contacto con brokers colaboradores de confianza. Las condiciones finales dependen de cada entidad y de tu perfil.",
      calc_title: "¿Hasta cuánto puedo comprar?",
      calc_sub: "Estima tu capacidad de compra con la regla del 35%: tu cuota no debería superar el 35 % de tu nómina.",
      calc_in_income: "Nómina / ingresos netos (€/mes)", calc_in_financing: "Financiación del banco (%)",
      calc_in_rate: "Tipo de interés fijo anual (%)", calc_in_term: "Plazo (años)",
      calc_rate_hint: "Cálculo con interés fijo durante todo el plazo, según la regla del 35 % sobre tu nómina.",
      calc_out_price: "Precio máximo de vivienda", calc_out_loan: "Hipoteca máxima", calc_out_payment: "Cuota máxima recomendada",
      calc_disclaimer: "Cálculo orientativo con interés fijo, no es una oferta de financiación. El precio supone que aportas la entrada (el % no financiado); los gastos de compra (~10 %) van aparte. Las condiciones reales dependen de cada banco y de tu perfil.",
      calc_link: "Calcula tu capacidad de compra", calc_back: "← Volver al inicio",
      cta_title: "Da el primer paso hoy. La valoración es <em>gratis</em>.",
      cta_p: "En menos de 24 h sabrás cuánto vale tu casa, estés donde estés. Sin compromiso y sin coste.",
      cta_btn1: "Pedir valoración gratis", cta_btn2: "Hablar por WhatsApp",
      foot_tag: "Inmobiliaria digital en toda España, con sede en Madrid. Valoramos tu casa con inteligencia artificial.",
      foot_contacto: "Contacto", foot_madrid: "Sede en Madrid · Trabajamos en toda España",
      foot_enlaces: "Enlaces", foot_l1: "Cómo funciona", foot_l2: "Zonas", foot_l3: "Preguntas frecuentes", foot_l4: "Valoración gratis", foot_l5: "Financiación",
      foot_redes: "Síguenos",
      foot_legal0: "Contacto", foot_legal1: "Aviso legal", foot_legal2: "Política de privacidad", foot_legal3: "Créditos fotográficos →"
    },

    en: {
      _title: "InmoIA · Sell your home anywhere in Spain with an AI valuation in 24 h",
      skip: "Skip to the valuation form",
      nav_como: "How it works", nav_porque: "Why InmoIA", nav_zonas: "Areas",
      nav_financiacion: "Financing",
      nav_opiniones: "Reviews", nav_faq: "FAQ", cta_header: "Free valuation",
      hero_eyebrow: "Digital estate agency · All of Spain",
      hero_title: "We sell your home at the <em>best possible price</em>, anywhere in Spain.",
      hero_sub: "An AI-powered valuation in 24 h plus an agent who knows your area. Free, no obligation, and we only get paid when we sell.",
      hero_p1: "AI valuation in 24 h", hero_p2: "€0 upfront", hero_p3: "Commission only if we sell",
      form_title: "How much is your home worth? Find out today.",
      f_nombre: "Name", f_telefono: "Phone", f_email: "Email", f_opcional: "(optional)",
      f_zona: "Area of interest",
      f_prefijo: "Country dialling code", f_mensaje: "Anything else we should know?",
      ph_nombre: "Your name", ph_email: "you@email.com", ph_zona: "E.g. Valencia, Ruzafa",
      ph_mensaje: "E.g. I'm not selling, I want to buy",
      check: 'I have read and accept the <a href="privacidad.html" target="_blank" rel="noopener">privacy policy</a>.',
      btn_pedir: "Get my free valuation", btn_whatsapp: "I'd rather chat on WhatsApp",
      form_foot: "Free and no obligation · We reply within 24 h.",
      form_success: "Thank you! We'll be in touch shortly. To speed things up, message us on WhatsApp.",
      stat1_t: "for your valuation", stat2_t: "upfront",
      stat3_n: "Only on a sale", stat3_t: "do we charge commission", stat4_n: "Local agent", stat4_t: "in your area",
      proc_eyebrow: "The process", proc_title: "Selling your home, in three simple steps.",
      step1_h: "Request your valuation", step1_p: "Fill in three details. Our AI cross-checks thousands of real transactions in your area to estimate your home's price.",
      step2_h: "We refine it in person", step2_p: "A local agent from our network visits the property, fine-tunes the price and designs the sales plan with you.",
      step3_h: "We sell, you get paid", step3_p: "We list it, filter buyers and guide you through to signing. We only get paid when you sell.",
      why_eyebrow: "Why InmoIA", why_title: "Data that doesn't get it wrong, judgment that understands your home.",
      why_p: "Artificial intelligence sets the right price from day one: not so high that your home sits unsold for months, not so low that you lose money. The local agent adds what no algorithm sees: the real condition, the light, the views, the neighbourhood.",
      why_f1: "AI-powered valuation in 24 h", why_f2: "Professional photography and listings",
      why_f3: "Publication on the leading portals", why_f4: "Screening of real buyers",
      why_f5: "Legal support all the way to signing", why_btn: "I want my valuation",
      zonas_eyebrow: "Where we work", zonas_title: "We work all over Spain.",
      zonas_lead: "We started in Madrid, where our head office is. Today we value and sell homes across the country with a network of local partner agents: you always deal with InmoIA, and someone who knows your street, your prices and your buyers visits the property.",
      zona1_h: "Madrid",
      zona1_p: "Our head office. The capital and its metro area, district by district.",
      zona2_h: "Big cities",
      zona2_p: "High-demand, high-competition markets where pricing right makes all the difference.",
      zona3_h: "Towns and smaller cities",
      zona3_p: "Where comparable homes are scarce, data and a local agent matter even more.",
      zonas_extra: "We value and sell in every region:",
      op_eyebrow: "Reviews", op_title: "What the people who trusted us have to say.",
      op_tp_txt: "All <strong>5 reviews</strong> on our Trustpilot profile are 5-star. TrustScore 4.1 out of 5.",
      op_tp_cta: "See them on Trustpilot",
      // Translations of the real Spanish reviews. Translate faithfully, never rewrite.
      testi1_q: "“Very happy with David's work. He was attentive the whole time and always willing to answer our questions. I now live in an amazing room, in a great location and with wonderful flatmates. Thank you David for helping us find the ideal place to live in Madrid.”",
      testi1_c: "Alejandra Moreno · Trustpilot, August 2026",
      testi2_q: "“Very happy with David's service and professionalism. He helped me find a room for my cousin, who was moving from Barcelona. Attentive and professional. Highly recommended for anyone looking for a good place to stay.”",
      testi2_c: "Sebastián Cardona · Trustpilot, August 2026",
      testi3_q: "“An incredible experience, a great house in a great spot. I'm happy with my new home and my flatmates.”",
      testi3_c: "María José Díaz Guao · Trustpilot, August 2026",
      testi4_q: "“David is a trustworthy professional. From the very first moment he helped me with every question I had about the flat I rented.”",
      testi4_c: "Leonardo Alonso · Trustpilot, August 2026",
      testi5_q: "“Without a doubt the best estate agency. I now live somewhere good and quiet, and I feel really comfortable.”",
      testi5_c: "Kami Luna · Trustpilot, August 2026",
      faq_eyebrow: "Frequently asked questions", faq_title: "What every owner wants to know.",
      faq1_q: "How much does the valuation cost?", faq1_a: "Nothing. It's completely free and with no obligation. We give you a first AI estimate within 24 h and, if you wish, refine it with a visit.",
      faq2_q: "When and how much do you charge?", faq2_a: "We only charge if we sell your home: a commission on the final sale price. Zero upfront and zero risk for you.",
      faq3_q: "What exactly is the “AI valuation”?", faq3_a: "A model that analyses real transactions and your property's features to estimate its market price. Then a local agent adjusts it in person.",
      faq4_q: "Which areas do you cover?", faq4_a: "All over Spain. Our head office is in Madrid, and elsewhere we work with local partner agents who visit your home. Get in touch wherever you are.",
      faq5_q: "Do I have to sign an exclusive agreement?", faq5_a: "We explain all the options. An exclusive lets us invest more in selling your home (photos, campaign, portals), but the decision is always yours.",
      fin_eyebrow: "Buying a home?", fin_title: "We also help you finance your purchase.",
      fin_lead: "We work with trusted mortgage brokers. We put you in touch so you get good terms, without having to go bank by bank.",
      fin_f1_h: "They compare the banks for you", fin_f1_p: "They present your profile to several lenders at once and bring you the best offers, with no repeated paperwork.",
      fin_f2_h: "Better terms", fin_f2_p: "Depending on your profile, they can secure a better interest rate, more financing and fewer tied-in products.",
      fin_f3_h: "Less paperwork, faster", fin_f3_p: "A single application and support all the way to signing at the notary. You always decide.",
      fin_btn: "Ask us about financing",
      fin_note: "InmoIA is not a credit intermediary: we put you in touch with trusted partner brokers. Final terms depend on each lender and on your profile.",
      calc_title: "How much can I afford?",
      calc_sub: "Estimate your buying power with the 35% rule: your payment shouldn't exceed 35% of your salary.",
      calc_in_income: "Salary / net income (€/month)", calc_in_financing: "Bank financing (%)",
      calc_in_rate: "Fixed annual interest rate (%)", calc_in_term: "Term (years)",
      calc_rate_hint: "Calculated with a fixed rate for the whole term, using the 35% rule on your salary.",
      calc_out_price: "Maximum property price", calc_out_loan: "Maximum mortgage", calc_out_payment: "Maximum recommended payment",
      calc_disclaimer: "Indicative estimate with a fixed rate, not a financing offer. The price assumes you provide the down payment (the non-financed part); purchase costs (~10%) are separate. Real terms depend on each bank and your profile.",
      calc_link: "Calculate how much you can afford", calc_back: "← Back to home",
      cta_title: "Take the first step today. The valuation is <em>free</em>.",
      cta_p: "In under 24 h you'll know what your home is worth, wherever you are. No obligation and no cost.",
      cta_btn1: "Get my free valuation", cta_btn2: "Chat on WhatsApp",
      foot_tag: "Digital estate agency covering all of Spain, based in Madrid. We value your home with artificial intelligence.",
      foot_contacto: "Contact", foot_madrid: "Based in Madrid · Working all over Spain",
      foot_enlaces: "Links", foot_l1: "How it works", foot_l2: "Areas", foot_l3: "FAQ", foot_l4: "Free valuation", foot_l5: "Financing",
      foot_redes: "Follow us",
      foot_legal0: "Contact", foot_legal1: "Legal notice", foot_legal2: "Privacy policy", foot_legal3: "Photo credits →"
    },

    zh: {
      _title: "InmoIA · 24小时人工智能估价，助您在西班牙各地出售房产",
      skip: "跳至估价表单",
      nav_como: "如何运作", nav_porque: "为什么选择 InmoIA", nav_zonas: "区域",
      nav_financiacion: "融资",
      nav_opiniones: "评价", nav_faq: "常见问题", cta_header: "免费估价",
      hero_eyebrow: "数字房产中介 · 西班牙全境",
      hero_title: "无论您在西班牙何处，我们都以<em>最优价格</em>出售您的房产。",
      hero_sub: "24小时人工智能估价，加上熟悉您所在区域的专业经纪人。免费、无义务，只有成交才收费。",
      hero_p1: "24小时人工智能估价", hero_p2: "无需预付费用", hero_p3: "只有成交才收取佣金",
      form_title: "您的房子值多少钱？今天就知道。",
      f_nombre: "姓名", f_telefono: "电话", f_email: "邮箱", f_opcional: "（选填）",
      f_zona: "感兴趣的区域",
      f_prefijo: "国家区号", f_mensaje: "还有什么需要我们了解的吗？",
      ph_nombre: "您的姓名", ph_email: "you@email.com", ph_zona: "例如：Valencia, Ruzafa",
      ph_mensaje: "例如：我不卖房，我想买房",
      check: '我已阅读并接受<a href="privacidad.html" target="_blank" rel="noopener">隐私政策</a>。',
      btn_pedir: "获取免费估价", btn_whatsapp: "我更想通过 WhatsApp 沟通",
      form_foot: "免费且无义务 · 我们将在24小时内回复。",
      form_success: "谢谢！我们会尽快与您联系。想更快的话，请通过 WhatsApp 联系我们。",
      stat1_t: "完成估价", stat2_t: "预付费用",
      stat3_n: "成交才收费", stat3_t: "收取佣金", stat4_n: "本地经纪人", stat4_t: "就在您所在的区域",
      proc_eyebrow: "流程", proc_title: "出售房产，只需三个简单步骤。",
      step1_h: "申请估价", step1_p: "填写三项信息。我们的人工智能会比对您所在区域成千上万的真实成交，估算您房产的价格。",
      step2_h: "我们上门精修", step2_p: "我们合作网络中的本地经纪人实地查看房产，细化价格，并与您一起制定销售方案。",
      step3_h: "成交，您收款", step3_p: "我们发布房源、筛选买家，并陪伴您直到签约。只有成交我们才收费。",
      why_eyebrow: "为什么选择 InmoIA", why_title: "数据不会出错，判断真正懂您的房子。",
      why_p: "人工智能从第一天起就给出合理价格：不会高到让房子滞销数月，也不会低到让您亏钱。本地经纪人则补足算法看不到的部分：真实状况、采光、景观与街区。",
      why_f1: "24小时人工智能估价", why_f2: "专业摄影与房源制作",
      why_f3: "在主流门户网站发布", why_f4: "筛选真实买家",
      why_f5: "全程法律陪伴至签约", why_btn: "我要估价",
      zonas_eyebrow: "我们的服务区域", zonas_title: "我们的服务覆盖西班牙全境。",
      zonas_lead: "我们从马德里起步，总部也设在那里。如今，我们通过本地合作经纪人网络在全国范围内估价和出售房产：您始终只与 InmoIA 对接，由熟悉您所在街道、价格和买家的经纪人上门查看房产。",
      zona1_h: "马德里",
      zona1_p: "我们的总部。首都及大都市区，逐个街区深耕。",
      zona2_h: "大城市",
      zona2_p: "需求旺盛、竞争激烈的市场，定价是否准确决定成败。",
      zona3_h: "中小城市与城镇",
      zona3_p: "可比房源较少的地方，数据和本地经纪人更加重要。",
      zonas_extra: "我们在所有自治区估价和出售房产：",
      op_eyebrow: "评价", op_title: "信任过我们的客户这样说。",
      op_tp_txt: "我们在 Trustpilot 上的 <strong>5 条评价</strong> 全部为五星。TrustScore 4.1 分（满分 5 分）。",
      op_tp_cta: "在 Trustpilot 上查看",
      // 真实评价的翻译（原文为西班牙语）。忠实翻译，不得改写。
      testi1_q: "「非常满意 David 的服务，他全程都很用心，随时耐心解答我们的疑问。我现在住在一个很棒的房间里，地段好，室友也很好。谢谢 David 帮我们在马德里找到理想的住处。」",
      testi1_c: "Alejandra Moreno · Trustpilot，2026 年 8 月",
      testi2_q: "「非常满意 David 的服务和专业态度，他帮我从巴塞罗那搬来的表弟找到了房间。细心又专业。非常推荐给正在找好住处的人。」",
      testi2_c: "Sebastián Cardona · Trustpilot，2026 年 8 月",
      testi3_q: "「非常棒的体验，房子和地段都很好，我对新家和室友都很满意。」",
      testi3_c: "María José Díaz Guao · Trustpilot，2026 年 8 月",
      testi4_q: "「David 是一位值得信赖的专业人士，从一开始就帮我解答了关于我所租房子的所有疑问。」",
      testi4_c: "Leonardo Alonso · Trustpilot，2026 年 8 月",
      testi5_q: "「毫无疑问是最好的房产中介，我现在住的地方很好也很安静，住得非常舒服。」",
      testi5_c: "Kami Luna · Trustpilot，2026 年 8 月",
      faq_eyebrow: "常见问题", faq_title: "每位业主都想知道的事。",
      faq1_q: "估价收费吗？", faq1_a: "完全免费，毫无义务。我们会在24小时内给出人工智能初步估价；如果您愿意，还可上门进一步精修。",
      faq2_q: "你们何时收费、收多少？", faq2_a: "只有卖出您的房产我们才收费：按最终成交价收取佣金。无需预付，对您毫无风险。",
      faq3_q: "“人工智能估价”究竟是什么？", faq3_a: "一个分析真实成交与您房产特征以估算市场价格的模型。之后由本地经纪人进行实地调整。",
      faq4_q: "你们服务哪些区域？", faq4_a: "西班牙全境。我们的总部位于马德里，在其他地区与本地合作经纪人合作，由他们上门查看您的房产。无论您身在何处，欢迎联系我们。",
      faq5_q: "我必须签独家委托吗？", faq5_a: "我们会向您说明所有选项。独家委托能让我们投入更多资源卖房（照片、推广、门户网站），但决定权始终在您。",
      fin_eyebrow: "正在买房？", fin_title: "我们还能帮您安排购房融资。",
      fin_lead: "我们与值得信赖的房贷经纪人合作。我们为您牵线，让您拿到好的条件，无需一家家银行去跑。",
      fin_f1_h: "他们替您比较各家银行", fin_f1_p: "把您的资料同时提交给多家银行，带回最优报价，无需重复准备材料。",
      fin_f2_h: "更优条件", fin_f2_p: "根据您的资质，他们可能争取到更低利率、更高贷款额度和更少的捆绑产品。",
      fin_f3_h: "材料更少，速度更快", fin_f3_p: "一份材料，全程陪伴直到在公证处签约。决定权始终在您。",
      fin_btn: "向我们咨询融资",
      fin_note: "InmoIA 不是信贷中介：我们只为您对接值得信赖的合作经纪人。最终条件取决于各家银行和您的资质。",
      calc_title: "我能买得起多少？",
      calc_sub: "用 35% 规则估算您的购房能力：月供不应超过工资的 35%。",
      calc_in_income: "工资 / 净收入（欧元/月）", calc_in_financing: "银行贷款比例（%）",
      calc_in_rate: "固定年利率（%）", calc_in_term: "贷款期限（年）",
      calc_rate_hint: "按整个期限的固定利率计算，依据工资的 35% 规则。",
      calc_out_price: "最高购房价格", calc_out_loan: "最高贷款额", calc_out_payment: "建议最高月供",
      calc_disclaimer: "按固定利率估算，仅供参考，并非融资报价。价格假设您支付首付（未融资部分）；购房费用（约 10%）另计。实际条件取决于各家银行和您的资质。",
      calc_link: "测算您的购房能力", calc_back: "← 返回首页",
      cta_title: "今天就迈出第一步。估价<em>免费</em>。",
      cta_p: "不到24小时，无论您身在何处，都能知道您的房子值多少钱。无义务、无费用。",
      cta_btn1: "获取免费估价", cta_btn2: "通过 WhatsApp 沟通",
      foot_tag: "覆盖西班牙全境的数字房产中介，总部位于马德里。我们用人工智能为您的房子估价。",
      foot_contacto: "联系", foot_madrid: "总部：马德里 · 服务西班牙全境",
      foot_enlaces: "链接", foot_l1: "如何运作", foot_l2: "区域", foot_l3: "常见问题", foot_l4: "免费估价", foot_l5: "融资",
      foot_redes: "关注我们",
      foot_legal0: "联系我们", foot_legal1: "法律声明", foot_legal2: "隐私政策", foot_legal3: "图片来源 →"
    }
  };

  function apply(lang) {
    if (!T[lang]) lang = "es";
    var dict = T[lang];
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (dict[k] != null) el.setAttribute("placeholder", dict[k]);
    });
    /* aria-label (controles sin etiqueta visible propia, p. ej. el prefijo del teléfono) */
    document.querySelectorAll("[data-i18n-al]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-al");
      if (dict[k] != null) el.setAttribute("aria-label", dict[k]);
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-lang") === lang);
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    var cur = document.querySelector("[data-lang-current]");
    if (cur) { cur.setAttribute("src", "assets/flags/" + lang + ".svg"); cur.setAttribute("alt", lang.toUpperCase()); }
    if (dict._title && !document.documentElement.hasAttribute("data-no-i18n-title")) document.title = dict._title;
    try { localStorage.setItem("inmoia_lang", lang); } catch (e) {}
  }

  function init() {
    var saved;
    try { saved = localStorage.getItem("inmoia_lang"); } catch (e) {}
    apply(saved || "es");

    var sw = document.querySelector("[data-lang-switch]");
    var toggle = document.querySelector("[data-lang-toggle]");
    function closeMenu() {
      if (!sw) return;
      sw.classList.remove("is-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
    if (toggle && sw) {
      toggle.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = sw.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang]");
      if (b) {
        e.preventDefault();
        apply(b.getAttribute("data-lang"));
        closeMenu();
        return;
      }
      if (sw && !e.target.closest("[data-lang-switch]")) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
