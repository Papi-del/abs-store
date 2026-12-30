(function () {
  var KEY = "absChatLanguage";
    var saved = localStorage.getItem(KEY);
  var lang = saved === "en" || saved === "fr"
    ? saved
    : ((navigator.language || "fr").toLowerCase().indexOf("en") === 0 ? "en" : "fr");

  var RAW = {
    "🌍 Langue": "🌍 Language",
    "☀️ Mode clair": "☀️ Light mode",
    "🌙 Mode sombre": "🌙 Dark mode",
    "📤 Partager ABS": "📤 Share ABS",
    "❓ Aide": "❓ Help",
    "ℹ️ À propos": "ℹ️ About",
    "🔒 Confidentialité": "🔒 Privacy",

    "Bienvenue chez ABS 🇳🇪": "Welcome to ABS 🇳🇪",
    "🏠 ACCUEIL": "🏠 HOME",
    "🏠 Accueil": "🏠 Home",
    "🛍️ Tous les produits": "🛍️ All products",
    "🛒 MES ACHATS": "🛒 MY PURCHASES",
    "🛒 Mon panier": "🛒 My cart",
    "📦 Passer commande": "📦 Place an order",
    "🔎 Suivre ma commande": "🔎 Track my order",
    "👤 Mon compte": "👤 My account",
    "🗂️ CATÉGORIES": "🗂️ CATEGORIES",
    "🌸 Parfums": "🌸 Perfumes",
    "👜 Sacs à main": "👜 Handbags",
    "👠 Chaussures": "👠 Shoes",
    "📞 AIDE ET INFORMATIONS": "📞 HELP AND INFORMATION",
    "💬 Service client": "💬 Customer service",
    "📞 Contactez-nous": "📞 Contact us",
    "🏪 ESPACE VENDEUR": "🏪 SELLER AREA",
    "🏪 Devenir vendeur": "🏪 Become a seller",
    "🔐 Connexion vendeur": "🔐 Seller login",

    "Accueil": "Home",
    "Boutique": "Shop",
    "Commander": "Order",
    "Mon compte": "My account",

    "La boutique pensée pour le Niger.": "The shop made for Niger.",
    "Parfums • Sacs • Chaussures": "Perfumes • Bags • Shoes",

    "Nos produits": "Our products",
    "Tous": "All",
    "Parfums": "Perfumes",
    "Sacs": "Bags",
    "Chaussures": "Shoes",
    "Soins de beauté": "Beauty care",
    "Ajouter au panier": "Add to cart",
    "Fermer ✕": "Close ✕",

    "Votre panier": "Your cart",
    "Votre panier est vide.": "Your cart is empty.",
    "Total :": "Total:",

    "Passer la commande": "Place your order",
    "Nom complet": "Full name",
      "Téléphone": "Phone",
    "E-mail (facultatif)": "Email (optional)",
    "Ville": "City",
    "Quartier / adresse": "Neighborhood / address",
    "Paiement": "Payment",
    "Livraison": "Delivery",
    "Choisir": "Choose",
    "Autre ville": "Other city",
    "Paiement à la livraison": "Cash on delivery",
    "Paiement mobile": "Mobile payment",
    "Autre": "Other",
    "Livraison à domicile": "Home delivery",
    "Retrait convenu avec ABS": "Pickup arranged with ABS",
    "Images de présentation provisoires. Les photos des produits réels seront remplacées après approvisionnement. Frais Niamey : 1 000 FCFA (tarif provisoire).":
      "Preview images only. Real product photos will replace them after stock arrives. Niamey fee: 1,000 FCFA (temporary rate).",
    "Résumé de livraison": "Delivery summary",
    "Niamey :": "Niamey:",
    "Autres villes : frais confirmés selon la destination.":
      "Other cities: fees confirmed according to the destination.",
    "Confirmer la commande": "Confirm order",

    "WhatsApp :": "WhatsApp:",
    "© 2026 ABS. Tous droits réservés.": "© 2026 ABS. All rights reserved.",

    "Mon compte ABS": "My ABS account",
    "Créez votre compte ou connectez-vous.": "Create your account or log in.",
    "Créer mon compte": "Create my account",
    "Se connecter": "Log in",
    "Se déconnecter": "Log out",
    "Bienvenue sur votre compte ABS !": "Welcome to your ABS account!",
    "Vous êtes connecté avec :": "You are logged in as:",
    "Mon espace client": "My customer area",
    "Votre espace personnel ABS.": "Your personal ABS area.",
    "Passer une commande": "Place an order",

    "Votre nom": "Your name",
    "Quartier, rue ou repère": "Neighborhood, street or landmark",
    "Votre adresse e-mail": "Your email address",
        "Mot de passe": "Password",

    "Connectez-vous ou créez votre compte.": "Log in or create your account.",
    "Adresse e-mail": "Email address",
    "Bienvenue !": "Welcome!",
    "← Retour à la boutique": "← Back to the shop",
    "🏪 Espace vendeur": "🏪 Seller area",
    "Accédez à votre compte": "Access your account",
    "Connexion réussie !": "Login successful!",
    "Vous êtes déconnecté.": "You are logged out.",
        "Compte créé avec succès !": "Account created successfully!",

    "Rechercher un produit...": "Search for a product...",
       "Aucun produit trouvé.": "No products found.",
       "Devise": "Currency",
    "Pays de livraison": "Delivery country",
    "Région": "Region",
    "État": "State",
    "Comté": "County",
    "Ville, quartier, rue ou repère": "City, neighborhood, street or landmark",
    "Passer la commande →": "Checkout →",
       "← Retour au panier": "← Back to cart",
    "Informations": "Details",
    "Adresse": "Address",
    "Récapitulatif": "Summary",
    "Sous-total": "Subtotal",
    "Frais confirmés après la commande": "Fee confirmed after the order",
    "Suivant →": "Next →",
       "← Retour": "← Back",
    "Mes commandes": "My orders",
       "📦 Mes commandes": "📦 My orders",
    "Comment voulez-vous continuer ?": "How would you like to continue?",
    "Se connecter ou créer un compte": "Log in or create an account",
    "Continuer en tant qu'invité →": "Continue as guest →",
    "Avec un compte, vous retrouvez vos commandes dans Mes commandes. En invité, gardez bien votre code de suivi.": "With an account, you find your orders in My orders. As a guest, keep your tracking code safe."
  };

  function norm(s) {
    return s.replace(/\uFE0F/g, "").replace(/\s+/g, " ").trim();
  }

  var D = {};
  Object.keys(RAW).forEach(function (k) { D[norm(k)] = RAW[k]; });

  var textRecords = new WeakMap();
  var attrRecords = new WeakMap();

  function skip(node) {
    var p = node.nodeType === 3 ? node.parentNode : node;
    if (!p) return true;
    if (/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName)) return true;
    if (p.closest && p.closest("#absChatWindow")) return true;
    return false;
  }

  function translateText(node) {
    if (skip(node)) return;
    var rec = textRecords.get(node);
    if (rec && node.nodeValue !== rec.shown) rec = null;
    if (!rec) rec = { fr: node.nodeValue, shown: node.nodeValue };
    var key = norm(rec.fr);
    if (!key) return;
    var out = rec.fr;
    if (lang === "en" && D[key]) {
      out = rec.fr.match(/^\s*/)[0] + D[key] + rec.fr.match(/\s*$/)[0];
    }
    rec.shown = out;
    node.nodeValue = out;
    textRecords.set(node, rec);
  }

  function translatePlaceholder(el) {
     if (el.closest && el.closest("#absChatWindow")) return;
    var rec = attrRecords.get(el);
    if (rec && el.getAttribute("placeholder") !== rec.shown) rec = null;
    if (!rec) rec = { fr: el.getAttribute("placeholder"), shown: null };
    var key = norm(rec.fr || "");
    var out = lang === "en" && D[key] ? D[key] : rec.fr;
    rec.shown = out;
    el.setAttribute("placeholder", out);
    attrRecords.set(el, rec);
  }

  function apply() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var list = [];
    var n;
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(translateText);
    document.querySelectorAll("[placeholder]").forEach(translatePlaceholder);
    document.documentElement.lang = lang;
  }

  function fixOptionValues() {
    document.querySelectorAll("#orderForm option").forEach(function (o) {
      if (o.hasAttribute("value")) return;
      var text = o.textContent.trim();
      o.setAttribute("value", text === "Choisir" ? "" : text);
    });
  }

  function setLang(l) {
    lang = l;
    localStorage.setItem(KEY, l);
    apply();
  }

  function init() {
    fixOptionValues();

    var btn = document.getElementById("languageOption");
    if (btn) {
      var fresh = btn.cloneNode(true);
      btn.parentNode.replaceChild(fresh, btn);
      fresh.addEventListener("click", function () {
        var dd = document.getElementById("optionsDropdown");
        if (dd) dd.classList.remove("show");
        setLang(lang === "fr" ? "en" : "fr");
      });
    }

    apply();

    var timer = null;
    new MutationObserver(function () {
      if (lang !== "en") return;
      clearTimeout(timer);
      timer = setTimeout(apply, 60);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();