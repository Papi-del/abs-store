(function (window) {
  "use strict";

  const K = window.ABS_KNOWLEDGE;

  if (!K || !K.utils) {
    console.error("ABS Knowledge System (version 3) not found. Load abs-knowledge.js first.");
    return;
  }

  const normalize = K.utils.normalize;
  const within1 = K.utils.within1;
  const STOP = K.utils.stopwords;

  const LANG_KEY = "absChatLanguage";

  try {
    const style = document.createElement("style");
    style.textContent = ".abs-message{white-space:pre-line}";
    document.head.appendChild(style);
  } catch (e) { /* ignore */ }

  // =====================================
  // SMALL HELPERS
  // =====================================

  function storedLanguage() {
    try {
      const s = localStorage.getItem(LANG_KEY);
      return s === "en" || s === "fr" ? s : null;
    } catch (e) {
      return null;
    }
  }

  function detectLanguage() {
    const s = storedLanguage();
    if (s) return s;
    return (navigator.language || "fr").toLowerCase().indexOf("en") === 0 ? "en" : "fr";
  }

  function saveLanguage(l) {
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* ignore */ }
  }

  function money(n) {
    return Number(n || 0).toLocaleString("fr-FR");
  }

  // Removes angle brackets so seller-written text can never inject HTML.
  function clean(value) {
    return String(value == null ? "" : value).replace(/[<>]/g, "").trim();
  }

  function ctxOf(text) {
    const q = normalize(text);
    return {
      raw: String(text || ""),
      q: q,
      padded: " " + q + " ",
      tokens: q ? q.split(" ") : []
    };
  }

  function hasPhrase(ctx, phrase) {
    const p = normalize(phrase);
    return !!p && ctx.padded.indexOf(" " + p + " ") !== -1;
  }

  function hasAny(ctx, list) {
    return list.some(function (p) { return hasPhrase(ctx, p); });
  }

  function hasWord(ctx, word) {
    if (word.indexOf(" ") !== -1) return hasPhrase(ctx, word);
    return ctx.tokens.some(function (t) {
      return t === word || (word.length >= 6 && t.length >= 5 && within1(t, word));
    });
  }

  function hasAnyWord(ctx, list) {
    return list.some(function (w) { return hasWord(ctx, w); });
  }

  // =====================================
  // CONSTANTS
  // =====================================

  const CATEGORIES = [
    { key: "parfums", en: "Perfumes", fr: "Parfums",
      words: ["parfum", "parfums", "perfume", "perfumes", "fragrance", "fragrances", "cologne", "eau de toilette"] },
    { key: "sacs", en: "Bags", fr: "Sacs",
      words: ["sac", "sacs", "bag", "bags", "handbag", "handbags", "sac a main", "sacs a main", "purse", "purses"] },
    { key: "chaussures", en: "Shoes", fr: "Chaussures",
      words: ["chaussure", "chaussures", "shoe", "shoes", "sandale", "sandales", "sandal", "sandals", "mocassin", "mocassins", "loafers", "footwear", "flats"] },
    { key: "soins de beaute", en: "Beauty care", fr: "Soins de beauté",
      words: ["soin", "soins", "beaute", "beauty", "skincare", "serum", "masque", "mask", "creme", "cream", "lotion", "huile", "oil"] },
    { key: "vetements", en: "Clothing", fr: "Vêtements",
      words: ["vetement", "vetements", "clothes", "clothing", "dress", "dresses", "robe", "robes", "chemise", "shirt", "pantalon", "pants"] },
    { key: "accessoires", en: "Accessories", fr: "Accessoires",
      words: ["accessoire", "accessoires", "accessory", "accessories", "bijou", "bijoux", "jewelry", "jewellery"] }
  ];

  const STATUS = {
    fr: {
      pending: "Commande reçue",
      confirmed: "Commande confirmée",
      processing: "En préparation",
      dispatched: "Expédiée",
      delivered: "Livrée",
      cancelled: "Annulée"
    },
    en: {
      pending: "Order received",
      confirmed: "Order confirmed",
      processing: "Being prepared",
      dispatched: "Dispatched",
      delivered: "Delivered",
      cancelled: "Cancelled"
    }
  };

  const GREET_WORDS = {
    hi: 1, hello: 1, hey: 1, bonjour: 1, salut: 1, bonsoir: 1, coucou: 1,
    salam: 1, salaam: 1, assalamu: 1, alaikum: 1, alaykum: 1, aleykoum: 1, asalam: 1,
    good: 1, morning: 1, afternoon: 1, evening: 1
  };

  const FILLER_WORDS = {
    there: 1, team: 1, abs: 1, assistant: 1, boutique: 1, everyone: 1, sir: 1, madam: 1,
    tout: 1, le: 1, monde: 1, svp: 1, please: 1
  };

  const SUGGESTIONS = {
    en: [
      "What products do you have?",
      "How do I place an order?",
      "How do I track my order?",
      "How much is delivery?",
      "How do I sell on ABS?",
      "Do you deliver outside Niger?"
    ],
    fr: [
      "Quels produits avez-vous ?",
      "Comment passer une commande ?",
      "Comment suivre ma commande ?",
      "Combien coûte la livraison ?",
      "Comment vendre sur ABS ?",
      "Livrez-vous hors du Niger ?"
    ]
  };

  // =====================================
  // PRODUCT HELPERS
  // =====================================

  async function loadProducts() {
    try {
      const list = await K.getProducts();
      return Array.isArray(list)
        ? list.filter(function (p) { return p && p.name && Number.isFinite(Number(p.price)); })
        : [];
    } catch (e) {
      return [];
    }
  }

  function catOf(p) {
    return clean(p.cat || p.category);
  }

    function soldBy(p, fr) {
    const shop = clean(p.shopName);
    return shop ? (fr ? "Vendu par " : "Sold by ") + shop : "";
  }

  function productLine(p, fr) {
    const s = soldBy(p, fr);
    return clean(p.name) + " : " + money(p.price) + " FCFA (" + catOf(p) + ")" + (soldBy(p, fr) ? ". " + soldBy(p, fr) : "") + ".";
}

  function productDetail(p, fr) {
    const s = soldBy(p, fr);
    let t = clean(p.name) + "\n" + money(p.price) + " FCFA · " + catOf(p) + (s ? "\n" + s : "");
    const d = clean(p.description);
    if (d) t += "\n\n" + (d.length > 220 ? d.slice(0, 217) + "..." : d);
    t += "\n\n" + (fr
      ? "Vous pouvez l'ajouter au panier depuis la boutique."
      : "You can add it to your cart from the shop.");
    return t;
  }

  function productsReply(intro, list, limit, fr) {
    const shown = list.slice(0, limit);
    let text = intro + "\n\n" + shown.map(function (p) { return "• " + productLine(p, fr); }).join("\n");
    if (list.length > shown.length) {
      const more = list.length - shown.length;
      text += "\n\n" + (fr ? "Et " + more + " autre(s) dans la boutique." : "And " + more + " more in the shop.");
    }
    return { text: text, shown: shown };
  }

  function findCategory(ctx) {
    for (let i = 0; i < CATEGORIES.length; i++) {
      if (hasAnyWord(ctx, CATEGORIES[i].words)) return CATEGORIES[i];
    }
    return null;
  }

  function inCategory(products, cat) {
    return products.filter(function (p) { return normalize(catOf(p)) === cat.key; });
  }

  function findNameMatches(ctx, products) {
    const out = [];

    products.forEach(function (p) {
      const nameNorm = normalize(p.name);
      const nameTokens = nameNorm.split(" ").filter(function (w) {
        return w.length >= 3 && !STOP[w];
      });
      if (!nameTokens.length) return;

      if (ctx.padded.indexOf(" " + nameNorm + " ") !== -1) {
        out.push({ p: p, ratio: 1, matched: nameTokens.length });
        return;
      }

      let matched = 0;
      nameTokens.forEach(function (nt) {
        if (ctx.tokens.some(function (u) {
          return u === nt || (nt.length >= 5 && u.length >= 4 && within1(u, nt));
        })) matched++;
      });

      const ratio = matched / nameTokens.length;
      if (matched >= 1 && ratio >= 0.5) out.push({ p: p, ratio: ratio, matched: matched });
    });

    out.sort(function (a, b) { return b.ratio - a.ratio || b.matched - a.matched; });
    return out;
  }

  function parseBudget(ctx) {
    const m = ctx.q.match(/(?:under|below|less than|max|maximum|up to|at most|moins de|moins que|inferieur a|jusqu a|pas plus de|budget(?: of| de)?)\s+(\d+(?: \d{3})*)/);
    return m ? parseInt(m[1].replace(/ /g, ""), 10) : null;
  }

  // =====================================
  // COUNTRIES, REGIONS, CITIES
  // =====================================

  function allCountries() {
    const cfg = (window.ABS_CONFIG && Array.isArray(window.ABS_CONFIG.countries)) ? window.ABS_CONFIG.countries : [];
    if (cfg.length) {
      return cfg.map(function (c) { return { code: c.code, name: c.name }; });
    }
    return Object.keys(K.countries || {}).map(function (code) {
      return { code: code, name: K.countries[code].name };
    });
  }

  function findCountry(ctx) {
    const list = allCountries();
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const names = [c.name].concat((K.countryAliases && K.countryAliases[c.code]) || []);
      if (names.some(function (n) { return hasPhrase(ctx, n); })) return c;
    }
    return null;
  }

  function findRegion(ctx) {
    if (hasAnyWord(ctx, ["europe", "european", "europeen", "europeenne"])) return "europe";
    if (hasAnyWord(ctx, ["asia", "asian", "asie", "asiatique"])) return "asia";
    if (hasAnyWord(ctx, ["africa", "african", "afrique", "africain"])) return "africa";
    return null;
  }

  function supportLine(fr) {
    const s = K.support || {};
    const parts = [];
    if (s.whatsapp) parts.push("WhatsApp " + s.whatsapp);
    if (s.email) parts.push("Email " + s.email);
    const where = parts.length
      ? parts.join(" · ")
      : (fr ? "la section Contact de la boutique" : "the Contact section of the shop");
    return (fr ? "Contactez notre équipe : " : "Contact our team: ") + where;
  }

  function supportExtra() {
    return { type: "support", url: (K.support && K.support.whatsappUrl) || "" };
  }

  function countryReply(c, fr) {
    if (K.getCountryStatus(c.code) === "active") {
      if (c.code === "NE") {
        return fr
          ? "ABS sert actuellement les clients au " + c.name + ". La livraison à Niamey coûte " + money(K.delivery.niamey) + " FCFA (tarif provisoire) ; pour les autres villes, les frais sont confirmés selon la destination."
          : "ABS currently serves customers in " + c.name + ". Delivery in Niamey costs " + money(K.delivery.niamey) + " FCFA (provisional rate); for other cities the fee is confirmed according to the destination.";
      }
      return fr
        ? "ABS sert actuellement les clients en " + c.name + ". Pour les détails de livraison, contactez le support."
        : "ABS currently serves customers in " + c.name + ". For delivery details, please contact support.";
    }
    return fr
      ? c.name + " fait partie de nos projets d'expansion, mais ABS n'y est pas encore disponible. Pour l'instant, nous servons le Niger.\n\n" + supportLine(true)
      : c.name + " is part of our expansion plans, but ABS is not available there yet. For now we serve Niger.\n\n" + supportLine(false);
  }

  function regionReply(region, fr) {
    if (region === "africa") {
      return fr
        ? "ABS démarre au Niger et prévoit de s'étendre à d'autres pays africains. Seul le Niger est actif aujourd'hui, et je n'ai pas de dates de lancement."
        : "ABS starts in Niger and plans to grow to other African countries. Only Niger is active today, and I don't have launch dates.";
    }
    const name = region === "asia" ? (fr ? "L'Asie" : "Asia") : (fr ? "L'Europe" : "Europe");
    return fr
      ? name + " fait partie de nos projets d'expansion, mais ABS n'y est pas encore disponible. Pour l'instant, nous servons le Niger.\n\n" + supportLine(true)
      : name + " is part of our expansion plans, but ABS is not available there yet. For now we serve Niger.\n\n" + supportLine(false);
  }

  function countriesReply(fr) {
    const list = allCountries();
    const active = list.filter(function (c) { return K.getCountryStatus(c.code) === "active"; }).map(function (c) { return c.name; });
    const planned = list.filter(function (c) { return K.getCountryStatus(c.code) !== "active"; }).map(function (c) { return c.name; });

    let t = fr
      ? "Actuellement disponible : " + (active.join(", ") || "Niger") + "."
      : "Currently available: " + (active.join(", ") || "Niger") + ".";

    if (planned.length) {
      t += "\n\n" + (fr ? "Prévus : " : "Planned: ") + planned.join(", ") + ".";
    }

    t += "\n\n" + (fr
      ? "Régions envisagées : Europe et Asie. Les pays prévus ne sont pas encore ouverts."
      : "Regions under consideration: Europe and Asia. Planned countries are not open yet.");

    return t;
  }

  function cityReply(city, fr) {
    if (normalize(city) === "niamey") {
      return fr
        ? "La livraison à Niamey coûte " + money(K.delivery.niamey) + " FCFA (tarif provisoire). Vous pouvez choisir la Livraison à domicile ou le Retrait convenu avec ABS au moment de la commande."
        : "Delivery in Niamey costs " + money(K.delivery.niamey) + " FCFA (provisional rate). At checkout you can choose Home delivery or Pickup arranged with ABS.";
    }
    return fr
      ? "Vous pouvez choisir " + city + " au moment de la commande. Les frais de livraison hors Niamey sont confirmés selon la destination ; contactez le support pour un devis.\n\n" + supportLine(true)
      : "You can choose " + city + " at checkout. Delivery fees outside Niamey are confirmed according to the destination; contact support for a quote.\n\n" + supportLine(false);
  }

  // =====================================
  // ORDER TRACKING (uses the public tracking record only)
  // =====================================

  async function lookupOrder(code, fr) {
    try {
      const appMod = await import("https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js");
      const fsMod = await import("https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js");
      const db = fsMod.getFirestore(appMod.getApp());
      const snap = await fsMod.getDoc(fsMod.doc(db, "orderTracking", code));

      if (!snap.exists()) {
        return ABS_ASSISTANT.response(
          fr
            ? "Je ne trouve aucune commande avec ce code. Vérifiez le code de suivi reçu après votre commande."
            : "I can't find an order with this code. Please check the tracking code you received after ordering.",
          { type: "tracking", found: false }
        );
      }

      const o = snap.data();
      const labels = STATUS[fr ? "fr" : "en"];
      const status = labels[o.status] || (fr ? "Statut non reconnu" : "Unrecognised status");
      const date = o.createdAt && o.createdAt.toDate
        ? o.createdAt.toDate().toLocaleDateString(fr ? "fr-FR" : "en-GB")
        : "";

      let text = (fr ? "Commande " : "Order ") + clean(o.orderNumber) +
        "\n" + (fr ? "Statut : " : "Status: ") + status;
      if (date) text += "\n" + (fr ? "Date : " : "Date: ") + date;
      if (o.city) text += "\n" + (fr ? "Ville : " : "City: ") + clean(o.city);
      text += "\n" + (fr ? "Total : " : "Total: ") + money(o.total) + " FCFA";
      text += "\n\n" + (fr ? "Suivi détaillé : " : "Full tracking: ") + "track.html?code=" + code;

      return ABS_ASSISTANT.response(text, {
        type: "tracking",
        found: true,
        url: "track.html?code=" + code
      });
    } catch (error) {
      console.error(error);
      return ABS_ASSISTANT.response(
        (fr
          ? "Je n'ai pas pu vérifier cette commande pour le moment. Utilisez la page de suivi du menu.\n\n"
          : "I couldn't check this order right now. Please use the tracking page from the menu.\n\n") + supportLine(fr),
        { type: "tracking", url: "track.html" }
      );
    }
  }

  function looksLikeTrackingCode(c) {
    return /\d/.test(c) || (c.match(/[A-Z]/g) || []).length >= 2;
  }

  // =====================================
  // THE ASSISTANT
  // =====================================

  const ABS_ASSISTANT = {

    version: "2.0.0",
    name: "ABS Assistant",

    language: detectLanguage(),

    history: [],

    settings: {
      maxHistory: 30,
      productResults: 5,
      showSuggestions: true
    },

    // =====================================
    // LANGUAGE MANAGEMENT
    // =====================================

    setLanguage: function (language) {
      if (!["en", "fr"].includes(language)) return false;

      ABS_ASSISTANT.language = language;
      saveLanguage(language);
      return true;
    },

    getLanguage: function () {
      return ABS_ASSISTANT.language;
    },

    getSuggestions: function () {
      return SUGGESTIONS[ABS_ASSISTANT.language === "fr" ? "fr" : "en"].slice();
    },

    // =====================================
    // MAIN MESSAGE PROCESSOR
    // =====================================

    sendMessage: async function (message) {

      const A = ABS_ASSISTANT;

      const stored = storedLanguage();
      if (stored) A.language = stored;

      const text = String(message || "").trim();

      if (!text) {
        return A.response(
          A.language === "fr"
            ? "Veuillez saisir votre message."
            : "Please enter a message."
        );
      }

      A.history.push({
        role: "user",
        message: text,
        timestamp: new Date().toISOString()
      });

      let result;

      try {
        result = await A.processMessage(text);
      } catch (error) {
        console.error(error);
        result = A.response(
          A.language === "fr"
            ? "Désolé, une erreur est survenue. Veuillez réessayer ou contacter notre équipe sur WhatsApp."
            : "Sorry, something went wrong. Please try again or contact our team on WhatsApp.",
          supportExtra()
        );
      }

      A.history.push({
        role: "assistant",
        message: result.message,
        timestamp: new Date().toISOString()
      });

      if (A.history.length > A.settings.maxHistory) {
        A.history = A.history.slice(-A.settings.maxHistory);
      }

      return result;
    },

    // =====================================
    // MESSAGE UNDERSTANDING
    // =====================================

    processMessage: async function (message) {

      const A = ABS_ASSISTANT;
      const ctx = ctxOf(message);

      // ---- Language switch typed in the chat ----
      if (hasAny(ctx, ["english please", "speak english", "in english", "switch to english", "change to english", "en anglais", "parle anglais", "parlez anglais", "anglais svp", "anglais s il vous plait"])) {
        A.setLanguage("en");
        return A.response("Sure! I'll speak English from now on. How can I help you?", { type: "language" });
      }
      if (hasAny(ctx, ["french please", "speak french", "in french", "switch to french", "change to french", "en francais", "parle francais", "parlez francais", "francais svp", "francais s il vous plait"])) {
        A.setLanguage("fr");
        return A.response("Bien sûr ! Je parlerai français à partir de maintenant. Comment puis-je vous aider ?", { type: "language" });
      }

      const fr = A.language === "fr";
      const tr = function (en, frText) { return A.language === "fr" ? frText : en; };
      const suggestionsExtra = function () {
        return A.settings.showSuggestions ? { suggestions: A.getSuggestions() } : {};
      };

      // ---- Tracking code typed or pasted in the chat ----
      const codes = ctx.raw.match(/\b[A-Za-z0-9]{20}\b/g) || [];
      const code = codes.find(looksLikeTrackingCode);
      if (code) return lookupOrder(code, fr);

      // ---- Order number (not the tracking code) ----
      if (/\bABS-\d+-\d+\b/i.test(ctx.raw)) {
        return A.response(
          tr("To track an order I need the tracking code (20 characters) shown after your order, not the order number. You can also use Track my order in the menu.",
             "Pour suivre une commande, j'ai besoin du code de suivi (20 caractères) affiché après votre commande, et non du numéro de commande. Vous pouvez aussi utiliser Suivre ma commande dans le menu."),
          { type: "tracking", url: "track.html" }
        );
      }

      // ---- Greetings, small talk, thanks, goodbye ----
      if (ctx.tokens.length && ctx.tokens.some(function (t) { return GREET_WORDS[t]; }) &&
          ctx.tokens.every(function (t) { return GREET_WORDS[t] || FILLER_WORDS[t] || t === "how" || t === "are" || t === "you" || t === "comment" || t === "allez" || t === "vous" || t === "ca" || t === "va"; })) {
        return A.response(
          tr("Hello! Welcome to ABS Boutique. How can I help you today?\n\nYou can ask me about products, prices, ordering, tracking, delivery or selling on ABS.",
             "Bonjour ! Bienvenue chez ABS Boutique. Comment puis-je vous aider ?\n\nVous pouvez me poser des questions sur les produits, les prix, les commandes, le suivi, la livraison ou la vente sur ABS."),
          Object.assign({ type: "greeting" }, suggestionsExtra())
        );
      }

      if (ctx.tokens.length <= 5 && hasAny(ctx, ["how are you", "comment vas tu", "comment allez vous", "comment ca va", "ca va"])) {
        return A.response(
          tr("I'm doing well, thank you! How can I help you with ABS today?",
             "Je vais bien, merci ! Comment puis-je vous aider avec ABS aujourd'hui ?"),
          suggestionsExtra()
        );
      }

      if (ctx.tokens.length <= 6 && hasAnyWord(ctx, ["thanks", "thank", "merci", "shukran"])) {
        return A.response(
          tr("You're welcome! Feel free to ask if you have more questions.",
             "Avec plaisir ! N'hésitez pas si vous avez d'autres questions.")
        );
      }

      if (ctx.tokens.length <= 4 && hasAny(ctx, ["bye", "goodbye", "au revoir", "a bientot"])) {
        return A.response(tr("Goodbye! Thank you for visiting ABS.", "Au revoir ! Merci d'avoir visité ABS."));
      }

      // ---- Help menu ----
      if (["help", "aide", "help me", "aidez moi", "aide moi"].indexOf(ctx.q) !== -1 ||
          hasAny(ctx, ["what can you do", "what can you help with", "how can you help", "que pouvez vous faire", "que peux tu faire", "comment pouvez vous m aider"])) {
        return A.response(
          tr("I can help you with:\n• Products, prices and categories\n• Placing and tracking orders (paste your tracking code)\n• Delivery and payment\n• Selling on ABS\n• Using the website\n• Our countries and expansion plans\n\n" + supportLine(false),
             "Je peux vous aider avec :\n• Les produits, prix et catégories\n• Passer et suivre des commandes (collez votre code de suivi)\n• La livraison et le paiement\n• La vente sur ABS\n• L'utilisation du site\n• Nos pays et projets d'expansion\n\n" + supportLine(true)),
          Object.assign({ type: "help" }, suggestionsExtra(), supportExtra())
        );
      }

      // ---- Countries, regions, cities ----
      const country = findCountry(ctx);
      if (country) {
        return A.response(countryReply(country, fr), { type: "country", country: country.code });
      }

      const region = findRegion(ctx);
      if (region) {
        return A.response(regionReply(region, fr), { type: "region", region: region });
      }

      if (hasAnyWord(ctx, ["countries", "country", "pays"])) {
        return A.response(countriesReply(fr), { type: "countries" });
      }

      const city = (K.cities || []).find(function (c) { return hasPhrase(ctx, c); });
      if (city) {
        return A.response(cityReply(city, fr), { type: "delivery" });
      }

      // ---- Products (always read from the live shop list) ----
      const products = await loadProducts();
      const cat = findCategory(ctx);

      const priceIntent = hasAny(ctx, ["price", "prices", "prix", "cost", "costs", "how much", "combien", "coute", "cout", "tarif"]);
      const productIntent = hasAny(ctx, [
        "do you have", "have you", "show me", "show", "list", "available", "find", "looking for",
        "i want", "i need", "avez vous", "vous avez", "montrez moi", "montre moi", "voir", "disponible",
        "disponibles", "cherche", "je cherche", "recherche", "je veux", "j ai besoin", "do you sell",
        "vendez vous", "vous vendez", "proposez vous", "que proposez"
      ]);
      const sellerWord = hasAnyWord(ctx, ["seller", "sellers", "vendeur", "vendeurs", "sell", "vendre"]);

      // Seller list
      if (hasAny(ctx, ["which sellers", "who are the sellers", "list of sellers", "our sellers", "which shops", "sellers on abs", "shops on abs", "quels vendeurs", "liste des vendeurs", "qui sont les vendeurs", "les vendeurs"])) {
        const shops = [];
        products.forEach(function (p) {
          const s = clean(p.shopName);
          if (s && shops.indexOf(s) === -1) shops.push(s);
        });
        return A.response(
          shops.length
            ? tr("Products in the shop are sold by ABS and by these seller shops: " + shops.join(", ") + ".",
                 "Les produits de la boutique sont vendus par ABS et par ces boutiques vendeuses : " + shops.join(", ") + ".")
            : tr("Right now, all products in the shop are sold by ABS.",
                 "Pour le moment, tous les produits de la boutique sont vendus par ABS."),
          { type: "sellers" }
        );
      }

      // A specific product by name
      const nameMatches = findNameMatches(ctx, products);
      if (nameMatches.length && (!cat || nameMatches[0].ratio === 1)) {
        const top = nameMatches[0].ratio;
        const best = nameMatches
          .filter(function (m) { return m.ratio === top; })
          .map(function (m) { return m.p; });

        if (best.length === 1) {
          const p = best[0];
          if (priceIntent) {
            return A.response(
              clean(p.name) + " : " + money(p.price) + " FCFA (" + catOf(p) + "). " + soldBy(p, fr) + ".",
              { type: "product", products: [p] }
            );
          }
          return A.response(productDetail(p, fr), { type: "product", products: [p] });
        }

        const r = productsReply(tr("I found several matching products:", "J'ai trouvé plusieurs produits :"), best, 5, fr);
        return A.response(r.text, { type: "products", products: r.shown });
      }

      // Budget: "bags under 10000"
      const budget = parseBudget(ctx);
      if (budget) {
        let pool = cat ? inCategory(products, cat) : products;
        pool = pool.filter(function (p) { return Number(p.price) <= budget; })
                   .sort(function (a, b) { return a.price - b.price; });
        if (!pool.length) {
          return A.response(
            tr("I don't see products up to " + money(budget) + " FCFA right now.",
               "Je ne vois pas de produits jusqu'à " + money(budget) + " FCFA pour le moment."),
            { type: "products", products: [] }
          );
        }
        const r = productsReply(
          tr("Products up to " + money(budget) + " FCFA:", "Produits jusqu'à " + money(budget) + " FCFA :"),
          pool, 6, fr
        );
        return A.response(r.text, { type: "products", products: r.shown });
      }

      // Cheapest / most expensive
      const cheap = hasAny(ctx, ["cheapest", "cheap", "affordable", "lowest price", "least expensive", "low price", "pas cher", "moins cher", "moins chere", "plus abordable", "petit prix", "bon marche"]);
      const pricey = hasAny(ctx, ["most expensive", "highest price", "plus cher", "plus chere", "haut de gamme"]);
      if (cheap || pricey) {
        const pool = (cat ? inCategory(products, cat) : products).slice()
          .sort(function (a, b) { return pricey ? b.price - a.price : a.price - b.price; });
        if (pool.length) {
          const r = productsReply(
            pricey
              ? tr("Our highest-priced products:", "Nos produits les plus chers :")
              : tr("Our most affordable products:", "Nos produits les plus abordables :"),
            pool, 3, fr
          );
          return A.response(r.text, { type: "products", products: r.shown });
        }
      }

      // Recommendations
      if (hasAny(ctx, ["recommend", "recommendation", "recommendations", "suggest", "suggestion", "gift", "gift idea", "cadeau", "idee cadeau", "recommande", "conseille", "conseillez", "what should i buy", "best product", "best products", "meilleur produit"])) {
        let picks = [];
        if (cat) {
          picks = inCategory(products, cat).slice(0, 5);
        } else {
          const seen = {};
          products.forEach(function (p) {
            const k = normalize(catOf(p));
            if (!seen[k] && picks.length < 5) { seen[k] = true; picks.push(p); }
          });
        }
        if (picks.length) {
          const r = productsReply(
            tr("Here are some products from the shop:", "Voici quelques produits de la boutique :"),
            picks, 5, fr
          );
          return A.response(r.text, { type: "products", products: r.shown });
        }
      }

      // Category listing
      const faq = K.findAnswer(message, A.language);
      const shortMessage = ctx.tokens.length <= 3;
      if (cat && (!faq || shortMessage || (productIntent && !sellerWord) || priceIntent)) {
        const list = inCategory(products, cat);
        const label = fr ? cat.fr : cat.en;
        if (!list.length) {
          return A.response(
            tr("I don't see any products in the \"" + label + "\" category right now.",
               "Je ne vois aucun produit dans la catégorie « " + label + " » pour le moment."),
            { type: "products", products: [] }
          );
        }
        const r = productsReply(tr("Here are our products: " + label, "Voici nos produits : " + label), list, 8, fr);
        return A.response(r.text, { type: "products", products: r.shown });
      }

      // Products overview
      if (hasAnyWord(ctx, ["product", "products", "produit", "produits", "catalogue", "catalog", "articles"]) &&
          !sellerWord && (ctx.tokens.length <= 4 || productIntent)) {
        if (!products.length) {
          return A.response(
            tr("Our catalogue is temporarily unavailable. ", "Notre catalogue est momentanément indisponible. ") + supportLine(fr),
            supportExtra()
          );
        }
        const counts = {};
        const order = [];
        products.forEach(function (p) {
          const c = catOf(p);
          if (!counts[c]) { counts[c] = 0; order.push(c); }
          counts[c]++;
        });
        const lines = order.map(function (c) { return "• " + c + " (" + counts[c] + ")"; }).join("\n");
        return A.response(
          tr("We currently offer:\n\n" + lines + "\n\nTell me a category or a product name for more details.",
             "Nous proposons actuellement :\n\n" + lines + "\n\nDites-moi une catégorie ou le nom d'un produit pour plus de détails."),
          { type: "overview" }
        );
      }

      // ---- Knowledge base answers ----
      if (faq) {
        const extra = { type: "knowledge", intent: faq.intent };
        if (faq.intent === "contact-support") Object.assign(extra, supportExtra());
        if (faq.intent === "order-tracking") extra.url = "track.html";
        return A.response(faq.answer, extra);
      }

      // Price question without a known product
      if (priceIntent) {
        const sample = products.slice(0, 3).map(function (p) { return clean(p.name); }).join(", ");
        return A.response(
          tr("Which product would you like the price of? Tell me its name" + (sample ? " (for example: " + sample + ")" : "") + ".",
             "De quel produit souhaitez-vous connaître le prix ? Donnez-moi son nom" + (sample ? " (par exemple : " + sample + ")" : "") + "."),
          { type: "price-prompt" }
        );
      }

      // ---- Unknown questions ----
      return A.response(
        tr("I don't have an answer to that yet. I can help with our products, prices, orders, tracking, delivery, payment and selling on ABS.\n\n" + supportLine(false),
           "Je n'ai pas encore la réponse à cette question. Je peux vous aider avec nos produits, les prix, les commandes, le suivi, la livraison, le paiement et la vente sur ABS.\n\n" + supportLine(true)),
        Object.assign({ type: "fallback", support: true }, suggestionsExtra(), supportExtra())
      );
    },

    // =====================================
    // RESPONSE FORMAT
    // =====================================

    response: function (message, extra) {

      return Object.assign({
        success: true,
        assistant: ABS_ASSISTANT.name,
        language: ABS_ASSISTANT.language,
        message: message,
        timestamp: new Date().toISOString()
      }, extra || {});

    },

    // =====================================
    // TEXT UTILITIES
    // =====================================

    normalize: function (value) {
      return normalize(value);
    },

    matches: function (query, keywords) {
      return keywords.some(function (keyword) {
        const normalized = normalize(keyword);
        return query === normalized || query.includes(normalized);
      });
    },

    // =====================================
    // CHAT HISTORY
    // =====================================

    getHistory: function () {
      return ABS_ASSISTANT.history.slice();
    },

    clearHistory: function () {
      ABS_ASSISTANT.history = [];
    },

    // =====================================
    // INTEGRATIONS
    // =====================================

    integrations: {

      products: true,

      orderTracking: true,

      firebase: true,

      sellerDashboard: false,

      customerAccounts: false,

      notifications: false,

      externalAI: false

    }

  };

  window.ABS_ASSISTANT = ABS_ASSISTANT;

  console.log("ABS Assistant initialized.");

})(window);