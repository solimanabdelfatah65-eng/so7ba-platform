/* ============================================================
   so7ba (صُحبة) — landing app
   Theme · Bilingual AR/EN · Lenis+GSAP (safe) · Supabase sandbox+leads
   ============================================================ */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const WA_NUMBER = "201553097676";

  /* ---------- safety: if motion libs fail, everything stays visible ---------- */
  setTimeout(() => {
    try {
      if (!window.gsap) document.documentElement.classList.add("no-js-fallback");
    } catch (e) { /* noop */ }
  }, 2600);

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>'
  };

  /* ---------- theme ---------- */
  const root = document.documentElement;
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("so7ba-theme", t); } catch (e) {}
    const btn = $("#themeToggle");
    if (btn) btn.innerHTML = t === "dark" ? ICONS.sun : ICONS.moon;
  }
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("so7ba-theme") || "dark"; } catch (e) {}
  applyTheme(savedTheme === "light" ? "light" : "dark");
  const themeBtn = $("#themeToggle");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- i18n templates ---------- */
  const T = {
    ar: {
      dir: "rtl", lang: "ar",
      nav_why: "لماذا صُحبة؟", nav_calc: "حاسبة الأرباح", nav_sandbox: "التجربة الحية", nav_pricing: "الباقات", nav_contact: "تواصل معنا",
      nav_wa: "تواصل واتساب", lang_btn: "EN",
      hero_badge: "منصة طلبات ذكية للمطاعم والكافيهات",
      hero_title: "حوّل مطعمك أو كافيهك إلى علامة رقمية تضاعف مبيعاتك وتلغي عمولات التطبيقات",
      hero_sub: "منيو QR فاخر بهوية علامتك، طلبات من الطاولات في 10 ثوانٍ، شاشة كاشير ومطبخ متزامنة لحظة بلحظة — بدون عمولة 30% لشركات التوصيل، وكل جنيه من مبيعاتك يرجع لك.",
      hero_cta_wa: "احجز استشارتك واتساب مجانًا",
      hero_cta_sandbox: "جرّب النظام لايف",
      hero_call: "أو راسلنا مباشرة:",
      phone_menu_title: "منيو طاولتك الذكي",
      phone_table: "طاولة ٤",
      live: "مباشر",
      sync_note: "الطلب يصل فورًا إلى شاشة الكاشير والمطبخ — بدون وسيط وبدون عمولة",
      cashier_title: "شاشة الكاشير والمطبخ",
      stat1: "عمولة التطبيقات", stat2: "متوسط زيادة قيمة الطلب", stat3: "ثوانٍ لطلب الطاولة", stat4: "دعم هندسي مباشر",
      why_kicker: "لماذا صُحبة؟",
      why_title: "كل ما يحتاجه مطعمك لينمو… في مكان واحد",
      why_sub: "صُممت صُحبة من الصفر لأصحاب المطاعم والكافيهات: تقنية فاخرة بهوية علامتك، تشغيل لحظي، ودعم بشري حقيقي.",
      b1t: "صفر عمولات توصيل", b1p: "كل طلب من قناتك الخاصة يعني 0% عمولة — مقابل 25–30% تذهب لشركات التوصيل على كل طلب. وفّر عشرات الآلاف شهريًا وأعد استثمارها في مطعمك.",
      b2t: "طلب QR من الطاولة في 10 ثوانٍ", b2p: "العميل يمسح الـQR، يتصفح المنيو بهوية مطعمك، ويطلب بنفسه. لا قوائم ورقية، لا انتظار للنادل، لا أخطاء طلب.",
      b3t: "مزامنة الكاشير والمطبخ KDS لحظيًا", b3p: "كل طلب يظهر فورًا على شاشة الكاشير وشاشة المطبخ مع تحديث الحالة: قيد التحضير ← جاهز ← تم التسليم.",
      b4t: "Upselling ذكي يرفع قيمة الفاتورة", b4p: "اقتراحات ذكية داخل المنيو (إضافات ومشروبات وحلويات) ترفع متوسط قيمة الطلب.", b4big: "+28%",
      b5t: "هوية بصرية مصممة خصيصًا لك", b5p: "لا قوالب رخيصة جاهزة. منيو وتجربة طلب مصممة بألوان وشخصية مطعمك بالكامل.",
      b6t: "دعم هندسي مباشر 24/7", b6p: "فريق هندسي حقيقي يرد عليك على واتساب في أي وقت — تحديثات وتعديلات بدون وسطاء.",
      calc_kicker: "حاسبة الأرباح", calc_title: "احسب كم توفّر كل شهر", calc_sub: "حرّك المنزلقات واكتشف حجم العمولات التي تدفعها اليوم لشركات التوصيل — وكم ستوفّر مع صُحبة.",
      calc_orders: "عدد الطلبات اليومية عبر التطبيقات", calc_check: "متوسط قيمة الطلب (جنيه)",
      calc_monthly_fee: "عمولات التطبيقات شهريًا (25%)", calc_yearly_fee: "عمولات التطبيقات سنويًا (25%)",
      calc_save_monthly: "توفيرك الشهري مع صُحبة", calc_save_yearly: "توفيرك السنوي مع صُحبة",
      calc_note: "بافتراض عمولة 25% (الحقيقة 25–30%). مع صُحبة تدفع رسوم منصة ثابتة صغيرة فقط.",
      calc_cta: "أرسل الحسبة دي لواتساب صُحبة",
      prep_status: "قيد التحضير",
    },
    en: {
      dir: "ltr", lang: "en",
      nav_why: "Why so7ba?", nav_calc: "Savings Calculator", nav_sandbox: "Live Sandbox", nav_pricing: "Pricing", nav_contact: "Contact",
      nav_wa: "WhatsApp Us", lang_btn: "عربي",
      hero_badge: "Smart ordering platform for restaurants & cafes",
      hero_title: "Turn your restaurant or cafe into a digital brand that doubles sales and kills app commissions",
      hero_sub: "A luxury QR menu in your own brand identity, 10-second table ordering, and a cashier + kitchen display synced in real time — with zero 30% delivery-app commissions. Every pound of your sales comes back to you.",
      hero_cta_wa: "Book a free WhatsApp consultation",
      hero_cta_sandbox: "Try the Live Sandbox",
      hero_call: "Or message us directly:",
      phone_menu_title: "Your smart table menu",
      phone_table: "Table 4",
      live: "LIVE",
      sync_note: "The order lands instantly on the cashier & kitchen screens — no middleman, no commission",
      cashier_title: "Cashier & Kitchen Display",
      stat1: "app commissions", stat2: "avg. order value lift", stat3: "seconds to order", stat4: "direct engineering support",
      why_kicker: "Why so7ba?",
      why_title: "Everything your restaurant needs to grow… in one place",
      why_sub: "so7ba was built from scratch for restaurant & cafe owners: luxury tech in your brand identity, real-time operations, and real human support.",
      b1t: "Zero delivery commissions", b1p: "Every order through your own channel means 0% commission — vs 25–30% lost to delivery apps on every single order. Save tens of thousands monthly and reinvest in your restaurant.",
      b2t: "10-second table QR ordering", b2p: "Guests scan the QR, browse a menu in your brand identity, and order themselves. No paper menus, no waiting for a waiter, no wrong orders.",
      b3t: "Real-time cashier & kitchen KDS sync", b3p: "Every order appears instantly on the cashier screen and the kitchen display, with live status: preparing → ready → served.",
      b4t: "Smart upselling that lifts every ticket", b4p: "Intelligent in-menu suggestions (add-ons, drinks & desserts) that raise your average order value.", b4big: "+28%",
      b5t: "Bespoke brand identity, built for you", b5p: "No cheap ready-made templates. A menu and ordering experience designed entirely around your colors and personality.",
      b6t: "24/7 direct engineering support", b6p: "A real engineering team replies on WhatsApp anytime — updates and tweaks with no middlemen.",
      calc_kicker: "Profit Calculator", calc_title: "See how much you save every month", calc_sub: "Move the sliders to discover how much commission you pay delivery apps today — and how much you would save with so7ba.",
      calc_orders: "Daily orders via delivery apps", calc_check: "Average order value (EGP)",
      calc_monthly_fee: "Monthly app commissions (25%)", calc_yearly_fee: "Yearly app commissions (25%)",
      calc_save_monthly: "Your monthly savings with so7ba", calc_save_yearly: "Your yearly savings with so7ba",
      calc_note: "Assuming a 25% commission (reality is 25–30%). With so7ba you pay only a small flat platform fee.",
      calc_cta: "Send this estimate to so7ba on WhatsApp",
      prep_status: "Preparing",
    },
  };
  const STR = {
    ar: {
      sb_kicker: "تجربة الأمثلة الحية", sb_title: "جرّب نظام الطلب بنفسك", sb_sub: "أضف أصنافًا إلى السلة وأرسل طلبًا تجريبيًا حقيقيًا — سيظهر فورًا في لوحة تحكم صُحبة التنفيذية.",
      sb_menu_title: "منيو التجربة", sb_cart_title: "سلة الطلب",
      sb_name: "الاسم لطلبك التجريبي", sb_name_ph: "مثال: أحمد",
      sb_table: "رقم الطاولة", sb_table_ph: "مثال: ٤ أو Takeaway",
      sb_submit: "إرسال الطلب التجريبي", sb_sending: "جارٍ الإرسال…",
      sb_empty: "سلتك فارغة — أضف صنفًا من المنيو للبدء!",
      sb_total: "الإجمالي", sb_egp: "جنيه",
      ticket_title: "تم استلام طلبك بنجاح!", ticket_sub: "هذا طلب تجريبي حقيقي حُفظ في Supabase وظهر في اللوحة التنفيذية.",
      ticket_code: "رقم الطلب",
      err_empty_cart: "أضف صنفًا واحدًا على الأقل أولًا.",
      err_send: "تعذر إرسال الطلب. تحقق من الاتصال وحاول مجددًا.",
      ok_lead: "تم إرسال طلب الاستشارة بنجاح! سنتواصل معك على واتساب قريبًا.",
      err_lead: "تعذر الإرسال الآن. جرّب واتساب مباشرة من الزر العائم.",
      pricing_kicker: "باقات صُحبة", pricing_title: "باقات واضحة بدون مفاجآت", pricing_sub: "اختر الباقة المناسبة لمرحلتك — وكلها بدون أي عمولة على المبيعات.",
      p1_name: "Starter QR", p1_desc: "للكافيهات والمطاعم الصغيرة اللي بتبدأ رقميًا",
      p1_f1: "منيو QR بهوية مطعمك (حتى 40 صنف)", "p1_f2": "طلب ذاتي من الطاولة بدون تسجيل", "p1_f3": "لوحة كاشير أساسية + إشعارات واتساب", "p1_f4": "ربط نطاق فرعي مجاني", "p1_f5": "دعم واتساب (أيام العمل)",
      p2_name: "Growth Pro", p2_desc: "للمطاعم والكافيهات النامية اللي عايزة تضاعف مبيعاتها",
      p2_f1: "كل مميزات Starter بدون حدود أصناف", "p2_f2": "شاشة مطبخ KDS لحظية + حالات الطلب", "p2_f3": "Upselling ذكي (إضافات واقتراحات)", "p2_f4": "تقارير مبيعات وأكثر الأصناف طلبًا", "p2_f5": "نطاق مخصص كامل بهوية علامتك", "p2_f6": "دعم أولوية 24/7",
      p3_name: "Enterprise Multi-Branch", p3_desc: "للسلاسل والفروع المتعددة",
      p3_f1: "كل مميزات Growth Pro لجميع الفروع", "p3_f2": "لوحة تحكم موحدة لكل الفروع", "p3_f3": "صلاحيات وأدوار للفريق (Roles)", "p3_f4": "تكامل مع أنظمة POS الحالية", "p3_f5": "مدير حساب مخصص + SLA",
      p_popular: "الأكثر شعبية", per_month: "/ شهريًا", custom: "حسب المشروع",
      p_cta: "ابدأ عبر واتساب",
      contact_kicker: "تواصل مع صُحبة", contact_title: "كل قنواتنا الرسمية في مكان واحد", contact_sub: "اختر القناة اللي تريّحك — فريقنا يرد على واتساب وكل المنصات.",
      form_title: "احجز استشارتك المجانية",
      f_name: "الاسم", f_biz: "اسم المطعم / الكافيه", f_phone: "رقم واتساب", f_city: "المدينة",
      f_pkg: "الباقة المهتم بها", f_notes: "أي تفاصيل إضافية؟ (اختياري)",
      f_notes_ph: "مثال: عندنا فرعين في القاهرة، محتاجين منيو QR وشاشة مطبخ…",
      f_submit: "إرسال طلب الاستشارة", f_sending: "جارٍ الإرسال…",
      pkg_none: "لسّا بقيّم…",
      hub_wa_t: "واتساب مباشر", hub_wa_s: "أسرع رد — +20 155 309 7676",
      hub_ig_t: "إنستجرام", hub_snap_t: "سناب شات", hub_tt_t: "تيك توك", hub_fb_t: "فيسبوك",
      footer_tag: "منصة طلبات ذكية فاخرة للمطاعم والكافيهات — منيو QR، كاشير ومطبخ متزامنان، وبدون أي عمولة توصيل.",
      footer_links: "روابط سريعة", footer_follow: "تابعنا",
      menu_items: [
        { n: "برجر صُحبة الخاص", d: "لحم بقري وجبنة شيدر وصوصنا السري", p: 145 },
        { n: "بيتزا مارغريتا", d: "صلصة طماطم طازجة وموزاريلا", p: 120 },
        { n: "لاتيه مثلج", d: "إسبريسو وحليب مبرد", p: 55 },
        { n: "سلطة سيزر", d: "خس روماني ودجاج مشوي", p: 95 }
      ]
    },
    en: {
      sb_kicker: "Live demo experience", sb_title: "Try the ordering system yourself", sb_sub: "Add items to the cart and send a real test order — it will appear instantly in the so7ba executive dashboard.",
      sb_menu_title: "Demo Menu", sb_cart_title: "Your Order",
      sb_name: "Name for your test order", sb_name_ph: "e.g. Ahmed",
      sb_table: "Table number", sb_table_ph: "e.g. 4 or Takeaway",
      sb_submit: "Send Test Order", sb_sending: "Sending…",
      sb_empty: "Your cart is empty — add an item from the menu to start!",
      sb_total: "Total", sb_egp: "EGP",
      ticket_title: "Order received successfully!", ticket_sub: "This is a real test order saved in Supabase and shown in the executive dashboard.",
      ticket_code: "Order #",
      err_empty_cart: "Add at least one item first.",
      err_send: "Could not send the order. Check your connection and try again.",
      ok_lead: "Consultation request sent! We will reach out on WhatsApp soon.",
      err_lead: "Could not send right now. Try WhatsApp directly via the floating button.",
      pricing_kicker: "so7ba Pricing", pricing_title: "Clear packages, no surprises", pricing_sub: "Pick the package that fits your stage — all with zero sales commission.",
      p1_name: "Starter QR", p1_desc: "For small cafes & restaurants going digital",
      p1_f1: "QR menu in your brand identity (up to 40 items)", "p1_f2": "Self-service table ordering, no signup", "p1_f3": "Basic cashier screen + WhatsApp notifications", "p1_f4": "Free subdomain linking", "p1_f5": "WhatsApp support (business days)",
      p2_name: "Growth Pro", p2_desc: "For growing restaurants & cafes ready to scale sales",
      p2_f1: "Everything in Starter, unlimited items", "p2_f2": "Real-time kitchen KDS + order statuses", "p2_f3": "Smart upselling (add-ons & suggestions)", "p2_f4": "Sales reports & top sellers", "p2_f5": "Full custom domain in your brand", "p2_f6": "Priority 24/7 support",
      p3_name: "Enterprise Multi-Branch", p3_desc: "For chains & multi-branch brands",
      p3_f1: "Everything in Growth Pro, all branches", "p3_f2": "Unified dashboard across branches", "p3_f3": "Team roles & permissions", "p3_f4": "Integration with existing POS systems", "p3_f5": "Dedicated account manager + SLA",
      p_popular: "Most Popular", per_month: "/ month", custom: "Custom",
      p_cta: "Start via WhatsApp",
      contact_kicker: "Contact so7ba", contact_title: "All our official channels in one place", contact_sub: "Pick whichever channel you prefer — our team replies on WhatsApp and every platform.",
      form_title: "Book your free consultation",
      f_name: "Name", f_biz: "Restaurant / Cafe name", f_phone: "WhatsApp number", f_city: "City",
      f_pkg: "Interested package", f_notes: "Anything else? (optional)",
      f_notes_ph: "e.g. We have two branches in Cairo, we need a QR menu + kitchen screen…",
      f_submit: "Send consultation request", f_sending: "Sending…",
      pkg_none: "Still deciding…",
      hub_wa_t: "WhatsApp Direct", hub_wa_s: "Fastest reply — +20 155 309 7676",
      hub_ig_t: "Instagram", hub_snap_t: "Snapchat", hub_tt_t: "TikTok", hub_fb_t: "Facebook",
      footer_tag: "A luxury smart ordering platform for restaurants & cafes — QR menus, synced cashier & kitchen, zero delivery commission.",
      footer_links: "Quick Links", footer_follow: "Follow Us",
      menu_items: [
        { n: "so7ba Signature Burger", d: "Beef, cheddar & our secret sauce", p: 145 },
        { n: "Margherita Pizza", d: "Fresh tomato sauce & mozzarella", p: 120 },
        { n: "Iced Latte", d: "Espresso & chilled milk", p: 55 },
        { n: "Caesar Salad", d: "Romaine lettuce & grilled chicken", p: 95 }
      ]
    }
  };

  /* ---------- state ---------- */
  let LANG = "ar";
  try { LANG = localStorage.getItem("so7ba-lang") || "ar"; } catch (e) {}
  if (LANG !== "ar" && LANG !== "en") LANG = "ar";
  const cart = new Map(); // item index -> qty

  const waLink = (msg) => "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  const fmt = (n) => Math.round(n).toLocaleString("en-US");

  function toast(msg, isErr) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.toggle("err", !!isErr);
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 4200);
  }

  /* ---------- Supabase (graceful if CDN blocked) ---------- */
  let supabaseClient = null;
  function getSupabase() {
    try {
      if (supabaseClient) return supabaseClient;
      if (!window.supabase || !window.SO7BA_CONFIG) return null;
      supabaseClient = window.supabase.createClient(
        window.SO7BA_CONFIG.supabaseUrl, window.SO7BA_CONFIG.supabaseAnonKey,
        { db: { schema: window.SO7BA_CONFIG.dbSchema || "so7ba" } }
      );
      return supabaseClient;
    } catch (e) { return null; }
  }

  /* ---------- apply language ---------- */
  function applyLang(lang) {
    LANG = lang === "en" ? "en" : "ar";
    const t = Object.assign({}, T[LANG], STR[LANG]);
    root.setAttribute("lang", t.lang);
    root.setAttribute("dir", t.dir);
    document.title = LANG === "ar" ? "صُحبة so7ba | منصة طلبات ذكية للمطاعم والكافيهات" : "so7ba | Smart Ordering for Restaurants & Cafes";
    try { localStorage.setItem("so7ba-lang", LANG); } catch (e) {}

    $$("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (t[k] !== undefined) el.textContent = t[k];
    });
    $$("[data-i18n-ph]").forEach(el => {
      const k = el.getAttribute("data-i18n-ph");
      if (t[k] !== undefined) el.setAttribute("placeholder", t[k]);
    });
    const lb = $("#langToggle");
    if (lb) lb.textContent = t.lang_btn;

    const genericMsg = LANG === "ar"
      ? "مرحبًا صُحبة! أرغب بالاستفسار عن منصة الطلب الذكية لمطعمي/كافيههي."
      : "Hi so7ba! I'd like to ask about the smart ordering platform for my restaurant/cafe.";
    $$("[data-wa-generic]").forEach(a => a.setAttribute("href", waLink(genericMsg)));
    $$("[data-wa-package]").forEach(a => {
      const pkg = a.getAttribute("data-wa-package");
      const m = LANG === "ar"
        ? "مرحبًا صُحبة! مهتم بباقة " + pkg + " — ممكن تفاصيل أكتر؟"
        : "Hi so7ba! I'm interested in the " + pkg + " package — could you share more details?";
      a.setAttribute("href", waLink(m));
    });

    renderSandboxMenu();
    renderCart();
    updateCalc();
    renderHeroMenu();
  }
  const langBtn = $("#langToggle");
  if (langBtn) langBtn.addEventListener("click", () => applyLang(LANG === "ar" ? "en" : "ar"));
  /* ---------- hero mini menu ---------- */
  function renderHeroMenu() {
    const box = $("#heroMenuRows");
    if (!box) return;
    const items = STR[LANG].menu_items.slice(0, 3);
    const icons = ["🍔", "🍕", "☕"];
    box.innerHTML = items.map((it, i) =>
      '<div class="menu-row"><div class="menu-thumb">' + icons[i] + "</div>" +
      '<div><div class="n">' + it.n + '</div><div class="p">' + it.p + " " + STR[LANG].sb_egp + "</div></div>" +
      '<button class="add" type="button" data-add="' + i + '" aria-label="add">+</button></div>'
    ).join("");
    $$("[data-add]", box).forEach(b => b.addEventListener("click", () => {
      setQty(parseInt(b.getAttribute("data-add"), 10), 1);
      const sb = $("#sandbox");
      if (sb) sb.scrollIntoView({ behavior: "smooth" });
    }));
  }

  /* ---------- calculator ---------- */
  function sliderFill(el) {
    const min = +el.min, max = +el.max, v = +el.value;
    el.style.setProperty("--fill", (((v - min) / (max - min)) * 100) + "%");
  }
  function updateCalc() {
    const o = $("#calcOrders"), c = $("#calcCheck");
    if (!o || !c) return;
    sliderFill(o); sliderFill(c);
    const orders = +o.value, check = +c.value;
    const monthlyFee = orders * check * 30 * 0.25;
    const ov = $("#calcOrdersVal"), cv = $("#calcCheckVal");
    if (ov) ov.textContent = fmt(orders);
    if (cv) cv.textContent = fmt(check);
    const set = (id, v) => { const el = $(id); if (el) el.textContent = fmt(v) + " " + STR[LANG].sb_egp; };
    set("#calcMonthlyFee", monthlyFee);
    set("#calcYearlyFee", monthlyFee * 12);
    set("#calcSaveMonthly", monthlyFee);
    set("#calcSaveYearly", monthlyFee * 12);
    const cta = $("#calcWa");
    if (cta) {
      const msg = LANG === "ar"
        ? "مرحبًا صُحبة! حسبت توفيري من العمولات: حوالي " + fmt(monthlyFee) + " جنيه شهريًا (" + fmt(monthlyFee * 12) + " سنويًا) — " + orders + " طلب/يوم بمتوسط " + check + " جنيه. عايز أعرف تفاصيل الباقات."
        : "Hi so7ba! I calculated my commission savings: ~" + fmt(monthlyFee) + " EGP/month (" + fmt(monthlyFee * 12) + " yearly) — " + orders + " orders/day at " + check + " EGP avg. Please send package details.";
      cta.setAttribute("href", waLink(msg));
    }
  }
  ["calcOrders", "calcCheck"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateCalc);
  });

  /* ---------- sandbox ---------- */
  const SB_ICONS = ["🍔", "🍕", "☕", "🥗"];
  function renderSandboxMenu() {
    const box = $("#sandboxMenu");
    if (!box) return;
    const s = STR[LANG];
    box.innerHTML = s.menu_items.map((it, i) => {
      const q = cart.get(i) || 0;
      return '<div class="sandbox-item"><div class="menu-thumb">' + SB_ICONS[i] + "</div>" +
        '<div class="info"><div class="nm">' + it.n + '</div><div class="ds">' + it.d + "</div>" +
        '<div style="color:var(--gold);font-weight:800">' + it.p + " " + s.sb_egp + "</div></div>" +
        '<div class="qty"><button type="button" data-dec="' + i + '" aria-label="minus">−</button>' +
        '<span class="qv">' + q + '</span><button type="button" data-inc="' + i + '" aria-label="plus">+</button></div></div>';
    }).join("");
    $$("[data-inc]", box).forEach(b => b.addEventListener("click", () => setQty(+b.getAttribute("data-inc"), 1)));
    $$("[data-dec]", box).forEach(b => b.addEventListener("click", () => setQty(+b.getAttribute("data-dec"), -1)));
  }
  function setQty(i, d) {
    const cur = cart.get(i) || 0;
    const next = Math.max(0, Math.min(99, cur + d));
    if (next === 0) cart.delete(i); else cart.set(i, next);
    renderSandboxMenu();
    renderCart();
  }
  function cartEntries() {
    const items = STR[LANG].menu_items;
    return Array.from(cart.entries()).map(([i, q]) => ({
      name: items[i].n, qty: q, price: items[i].p, subtotal: items[i].p * q
    }));
  }
  function cartTotal() { return cartEntries().reduce((a, e) => a + e.subtotal, 0); }

  function renderCart() {
    const box = $("#cartLines");
    if (!box) return;
    const s = STR[LANG];
    const entries = cartEntries();
    if (!entries.length) {
      box.innerHTML = '<div class="empty-state">' + s.sb_empty + "</div>";
    } else {
      box.innerHTML = entries.map(e =>
        '<div class="cart-line"><span><b>' + e.name + "</b> × " + e.qty + "</span><span>" + fmt(e.subtotal) + " " + s.sb_egp + "</span></div>"
      ).join("");
    }
    const tot = $("#cartTotalAmt");
    if (tot) tot.textContent = fmt(cartTotal()) + " " + s.sb_egp;
  }
  /* ---------- sandbox submit ---------- */
  const orderForm = $("#orderForm");
  if (orderForm) orderForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const s = STR[LANG];
    const entries = cartEntries();
    if (!entries.length) { toast(s.err_empty_cart, true); return; }
    const btn = $("#orderSubmitBtn");
    const nameEl = $("#orderName"), tableEl = $("#orderTable");
    const payload = {
      customer_name: nameEl ? nameEl.value.trim() : "",
      table_no: (tableEl && tableEl.value.trim()) || "Takeaway",
      items: entries.map(e => ({ name: e.name, qty: e.qty, price: e.price })),
      total: cartTotal(),
      status: "pending"
    };
    if (btn) { btn.disabled = true; btn.textContent = s.sb_sending; }
    try {
      const sb = getSupabase();
      if (!sb) throw new Error("supabase unavailable");
      const { data, error } = await sb.from("demo_orders").insert(payload).select("id").single();
      if (error) throw error;
      const ticket = $("#orderTicket");
      const code = $("#ticketCode");
      if (code && data && data.id) code.textContent = "#" + String(data.id).slice(0, 8).toUpperCase();
      if (ticket) {
        ticket.classList.add("show");
        try {
          if (window.gsap) gsap.fromTo(ticket, { scale: .92, opacity: 0, y: 16 }, { scale: 1, opacity: 1, y: 0, duration: .7, ease: "back.out(1.6)" });
        } catch (e) { /* ticket already visible via .show */ }
        ticket.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      cart.clear();
      renderSandboxMenu();
      renderCart();
    } catch (e) {
      toast(s.err_send, true);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = s.sb_submit; }
    }
  });

  /* ---------- lead / consultation form ---------- */
  const leadForm = $("#leadForm");
  if (leadForm) leadForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const s = STR[LANG];
    const btn = $("#leadSubmitBtn");
    const val = (id) => { const el = $(id); return el ? el.value.trim() : ""; };
    const pkgSel = $("#leadPackage");
    const payload = {
      client_name: val("#leadName"),
      business_name: val("#leadBusiness"),
      phone: val("#leadPhone"),
      city: val("#leadCity"),
      package: pkgSel && pkgSel.value ? pkgSel.value : null,
      notes: val("#leadNotes"),
      status: "new",
      source: "website"
    };
    if (btn) { btn.disabled = true; btn.textContent = s.f_sending; }
    try {
      const sb = getSupabase();
      if (!sb) throw new Error("supabase unavailable");
      const { error } = await sb.from("leads").insert(payload);
      if (error) throw error;
      toast(s.ok_lead, false);
      leadForm.reset();
    } catch (e) {
      toast(s.err_lead, true);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = s.f_submit; }
    }
  });

  /* ---------- bento spotlight follows mouse ---------- */
  $$(".bento-card").forEach(card => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 100) + "%");
      card.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 100) + "%");
    });
  });
  /* ---------- mobile menu ---------- */
  const burger = $("#burgerBtn");
  const mobileMenu = $("#mobileMenu");
  if (burger && mobileMenu) burger.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $$("#mobileMenu a").forEach(a => a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    if (burger) burger.setAttribute("aria-expanded", "false");
  }));

  /* ---------- smooth motion: Lenis + GSAP (fully fault-tolerant) ---------- */
  let lenis = null;
  try {
    if (window.Lenis) {
      lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
      // When GSAP is present its ticker drives Lenis below; otherwise use a plain RAF loop.
      if (!window.gsap) {
        function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
        requestAnimationFrame(raf);
      }
    }
  } catch (e) { lenis = null; }

  // Smooth anchor navigation (works with or without Lenis)
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -90 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });

  try {
    if (window.gsap && window.ScrollTrigger) {
      document.documentElement.classList.add("js-motion");
      gsap.registerPlugin(ScrollTrigger);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
      }
      // Hero entrance (staggered, gentle)
      gsap.fromTo(".hero [data-hero]",
        { y: 34, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.1,
          onComplete: () => $$(".hero [data-hero]").forEach(el => el.dataset.revealed = "1") });
      // Scroll reveals
      $$("[data-reveal]").forEach(el => {
        if (el.closest(".hero")) return;
        gsap.fromTo(el,
          { y: 44, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onComplete: () => { el.dataset.revealed = "1"; } });
      });
      // Gentle float on devices
      gsap.to(".device-phone", { y: -12, duration: 3.2, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".device-kds", { y: 10, duration: 3.8, yoyo: true, repeat: -1, ease: "sine.inOut" });
    } else {
      document.documentElement.classList.add("no-js-fallback");
    }
  } catch (e) {
    document.documentElement.classList.add("no-js-fallback");
  }

  /* ---------- 3D tilt on device mockups ---------- */
  try {
    const stage = $("#devicesStage");
    if (stage && window.matchMedia("(pointer:fine)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce) {
        stage.addEventListener("pointermove", (e) => {
          const r = stage.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          const phone = $(".device-phone", stage), kds = $(".device-kds", stage);
          try {
            if (window.gsap) {
              if (phone) gsap.to(phone, { rotationY: px * 14, rotationX: -py * 10, duration: 0.6, ease: "power2.out" });
              if (kds) gsap.to(kds, { rotationY: px * 8, rotationX: -py * 6, duration: 0.6, ease: "power2.out" });
            }
          } catch (err) { /* noop */ }
        });
        stage.addEventListener("pointerleave", () => {
          try {
            if (window.gsap) gsap.to($$(".device", stage), { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3.out" });
          } catch (err) { /* noop */ }
        });
      }
    }
  } catch (e) { /* tilt is decorative only */ }

  /* ---------- init ---------- */
  applyLang(LANG);
})();
