(function () {
  var KEY = "absChatLanguage";
  var saved = localStorage.getItem(KEY);
  var lang = saved === "en" || saved === "fr"
    ? saved
    : ((navigator.language || "fr").toLowerCase().indexOf("en") === 0 ? "en" : "fr");

  var RAW = {
    "Espace vendeur": "Seller area",
    "Se déconnecter": "Log out",
    "Vérification de votre compte vendeur...": "Checking your seller account...",
    "Bienvenue dans votre boutique": "Welcome to your shop",
    "Boutique :": "Shop:",
    "Statut du compte :": "Account status:",
    "Approuvé": "Approved",
    "🔎 Suivre une commande": "🔎 Track an order",
    "Ajouter un produit": "Add a product",
    "Votre produit sera examiné par ABS avant d'apparaître dans la boutique.": "Your product will be reviewed by ABS before it appears in the shop.",
    "Nom du produit": "Product name",
    "Catégorie": "Category",
    "Parfums": "Perfumes",
    "Sacs": "Bags",
    "Chaussures": "Shoes",
    "Vêtements": "Clothing",
    "Accessoires": "Accessories",
    "Soins de beauté": "Beauty care",
    "Autre": "Other",
    "Prix en FCFA": "Price in FCFA",
    "Quantité en stock": "Quantity in stock",
    "📸 Photo du produit (JPG, PNG ou WebP, max 5 Mo)": "📸 Product photo (JPG, PNG or WebP, max 5 MB)",
    "Description du produit": "Product description",
    "Ajouter le produit": "Add product",
    "Mes produits": "My products",
    "Chargement...": "Loading...",
    "produit(s)": "product(s)",
    "En attente d'approbation": "Waiting for approval",
    "Refusé": "Rejected",
    "Supprimer": "Delete",
    " · Stock : ": " · Stock: ",
    "Mes commandes": "My orders",
    "La gestion des commandes sera disponible prochainement.": "Order management will be available soon.",
    "📸 Envoi de la photo en cours...": "📸 Uploading photo...",
    "Enregistrement...": "Saving...",
    "Produit envoyé ! Il apparaîtra dans la boutique après approbation par ABS.": "Product sent! It will appear in the shop after ABS approval.",
    "Veuillez vous connecter avec votre compte vendeur.": "Please log in with your seller account.",
    "Vérification de l'approbation de votre compte...": "Checking your account approval...",
    "Aucun profil vendeur trouvé. Veuillez contacter l'administration ABS.": "No seller profile found. Please contact ABS administration.",
    "Votre compte vendeur n'est pas autorisé à accéder à ce tableau de bord.": "Your seller account is not authorized to access this dashboard.",
    "Impossible de vérifier votre compte. Veuillez réessayer ou contacter l'administration ABS.": "Could not verify your account. Please try again or contact ABS administration.",
    "La déconnexion a échoué. Veuillez réessayer.": "Logout failed. Please try again.",
    "Impossible de charger vos produits.": "Could not load your products.",
    "Suppression impossible : ": "Could not delete: ",
    "Prix invalide.": "Invalid price.",
    "Stock invalide.": "Invalid stock.",
    "Veuillez choisir une photo.": "Please choose a photo.",
    "Choisissez une image JPG, PNG ou WebP.": "Choose a JPG, PNG or WebP image.",
    "La photo ne doit pas dépasser 5 Mo.": "The photo must not exceed 5 MB.",
    "Échec de l'envoi de la photo.": "Photo upload failed.",
        "Erreur : ": "Error: ",
    "🌍 Pays du vendeur (où se trouve le produit)": "🌍 Seller's country (where the product is located)",
    "Choisir le pays": "Choose the country",
    "Prix en ": "Price in ",
    "Prix": "Price",
    "Choisissez d'abord le pays : la devise s'affichera ici.": "Choose the country first: the currency will appear here.",
    "Votre prix est enregistré en ": "Your price is saved in "
  };

  function collapse(s) {
    return s.replace(/\s+/g, " ");
  }

  var keys = Object.keys(RAW).sort(function (a, b) { return b.length - a.length; });

  function toEnglish(fr) {
    var lead = fr.match(/^\s*/)[0];
    var trail = fr.match(/\s*$/)[0];
    var core = collapse(fr).trim();
    var out = core;
    keys.forEach(function (k) {
      var key = collapse(k).trim();
      if (out.indexOf(key) !== -1) out = out.split(key).join(RAW[k]);
    });
    if (out === core) return fr;
    return (lead ? " " : "") + out + (trail ? " " : "");
  }

  var textRecords = new WeakMap();
  var attrRecords = new WeakMap();

  function skip(node) {
    var p = node.nodeType === 3 ? node.parentNode : node;
    if (!p) return true;
    return /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName);
  }

  function translateText(node) {
    if (skip(node)) return;
    var rec = textRecords.get(node);
    if (rec && node.nodeValue !== rec.shown) rec = null;
    if (!rec) rec = { fr: node.nodeValue, shown: node.nodeValue };
    var out = lang === "en" ? toEnglish(rec.fr) : rec.fr;
    rec.shown = out;
    node.nodeValue = out;
    textRecords.set(node, rec);
  }

  function translatePlaceholder(el) {
    var rec = attrRecords.get(el);
    if (rec && el.getAttribute("placeholder") !== rec.shown) rec = null;
    if (!rec) rec = { fr: el.getAttribute("placeholder"), shown: null };
    var out = lang === "en" ? toEnglish(rec.fr) : rec.fr;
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
    var btn = document.getElementById("sellerLangBtn");
    if (btn) btn.textContent = lang === "en" ? "Français" : "English";
  }

  function fixOptionValues() {
    document.querySelectorAll("select option").forEach(function (o) {
      if (o.hasAttribute("value")) return;
      var text = o.textContent.trim();
      o.setAttribute("value", text === "Catégorie" ? "" : text);
    });
  }

  function init() {
    fixOptionValues();

    var header = document.querySelector("header");
    if (header) {
      var btn = document.createElement("button");
      btn.id = "sellerLangBtn";
      btn.type = "button";
      btn.style.cssText =
        "width:auto;padding:8px 14px;margin:8px 0 0;font-size:14px;" +
        "background:#29292e;color:#fff;border:1px solid #555;" +
        "border-radius:8px;cursor:pointer";
      btn.addEventListener("click", function () {
        lang = lang === "en" ? "fr" : "en";
        localStorage.setItem(KEY, lang);
        apply();
      });
      header.appendChild(btn);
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