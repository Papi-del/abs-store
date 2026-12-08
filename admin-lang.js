(function () {
  var KEY = "absAdminLang";
  var saved = localStorage.getItem(KEY);
  var lang = saved === "fr" ? "fr" : "en";

  var RAW = {
    "Administration de la boutique": "Store administration",
    "Connexion administrateur": "Administrator login",
    "Connectez-vous avec votre compte administrateur ABS.": "Log in with your ABS administrator account.",
    "Adresse e-mail": "Email address",
    "Mot de passe": "Password",
    "Se connecter": "Log in",
    "Se déconnecter": "Log out",
    "Vous êtes déconnecté.": "You are logged out.",

    "Gestion des produits": "Product management",
    "Ajoutez un produit ou modifiez un produit existant.": "Add a product or edit an existing one.",
    "Nom du produit": "Product name",
    "Catégorie : Parfums, Sacs, Chaussures...": "Category: Perfumes, Bags, Shoes...",
    "Prix en FCFA": "Price in FCFA",
    "📸 Photo du produit": "📸 Product photo",
    "Choisissez une photo depuis votre téléphone.": "Choose a photo from your phone.",
    "Icône (ex. ✦)": "Icon (e.g. ✦)",
    "Description du produit": "Product description",
    "Ajouter le produit": "Add product",
    "Annuler la modification": "Cancel edit",
    "Enregistrer les modifications": "Save changes",
    "Produits enregistrés": "Saved products",
    "Chargement des produits...": "Loading products...",
    "Aucun produit trouvé.": "No products found.",
    "produit(s)": "product(s)",
    "Modifier": "Edit",
    "Supprimer": "Delete",
    "Sans catégorie": "No category",
    "Produit sans nom": "Unnamed product",
    "Impossible de charger les produits.": "Could not load products.",
    "Produit modifié.": "Product updated.",
    "Produit ajouté.": "Product added.",
    "Produit supprimé.": "Product deleted.",
    "Veuillez choisir une photo du produit.": "Please choose a product photo.",
    "Vérifiez les informations du produit.": "Check the product information.",
    "Envoi de la photo en cours...": "Uploading photo...",
    "Accès refusé : ce compte n'est pas administrateur.": "Access denied: this account is not an administrator.",
    "Accès refusé.": "Access denied.",
    "Connexion en cours...": "Logging in...",
    "Connexion réussie.": "Login successful.",

    "🏪 Candidatures des vendeurs": "🏪 Seller applications",
    "Vérifiez les inscriptions avant d'approuver les vendeurs.": "Check registrations before approving sellers.",
    "Chargement des candidatures...": "Loading applications...",
    "candidature(s)": "application(s)",
    "Aucune candidature pour le moment.": "No applications yet.",
    "Boutique sans nom": "Unnamed shop",
    "Téléphone : ": "Phone: ",
    "Non renseigné": "Not provided",
    "Statut : ": "Status: ",
    "Approuver": "Approve",
    "Refuser": "Reject",
    "Vendeur approuvé.": "Seller approved.",
    "Candidature refusée.": "Application rejected.",

    "Contrôlez les fonctionnalités commerciales de la marketplace ABS.": "Control the commercial features of the ABS marketplace.",
    "Commission configurable sur les ventes des vendeurs.": "Configurable commission on seller sales.",
    "Définissez le pourcentage convenu avec les vendeurs.": "Set the percentage agreed with sellers.",
    "Activez ou désactivez les abonnements premium des vendeurs.": "Turn seller premium subscriptions on or off.",
    "Permettez aux vendeurs de promouvoir leurs produits.": "Allow sellers to promote their products.",
    "Activez les annonces mises en avant pour donner plus de visibilité aux produits.": "Turn on featured listings to give products more visibility.",
    "Important :": "Important:",
    "Ces paramètres contrôlent la configuration des fonctionnalités. Les paiements, commissions et prélèvements ne sont pas encore connectés. Aucun vendeur ne sera facturé par ces interrupteurs.":
      "These settings control feature configuration. Payments, commissions and charges are not connected yet. No seller will be billed by these switches.",
    "Enregistrer les paramètres": "Save settings",
    "Enregistrement...": "Saving...",
    "Chargement des paramètres...": "Loading settings...",
    "Paramètres chargés.": "Settings loaded.",
    "Paramètres enregistrés avec succès.": "Settings saved successfully.",

    "📦 Commandes": "📦 Orders",
    "commande(s)": "order(s)",
    "Chargement des commandes...": "Loading orders...",
    " · Statut : ": " · Status: ",
    "Adresse : ": "Address: ",
    " · Paiement : ": " · Payment: ",
    " · Livraison : ": " · Delivery: ",
    " · Articles : ": " · Items: ",
    "Code de suivi : ": "Tracking code: ",
    "Mettre à jour le statut": "Update status",
    "Statut de la commande mis à jour.": "Order status updated.",
    "En attente": "Pending",
    "Confirmée": "Confirmed",
    "En préparation": "Being prepared",
    "Expédiée": "Dispatched",
    "Livrée": "Delivered",
    "Annulée": "Cancelled",
    "Paiement à la livraison": "Cash on delivery",
    "Paiement mobile": "Mobile payment",
    "Livraison à domicile": "Home delivery",
    "Retrait convenu avec ABS": "Pickup arranged with ABS",
    "⚠️ Les prix de cette commande ne correspondent pas au catalogue. Vérifiez avant de confirmer.":
      "⚠️ This order's prices do not match the catalogue. Check before confirming.",

    "🛍️ Produits des vendeurs": "🛍️ Seller products",
    "Chargement des produits vendeurs...": "Loading seller products...",
    "Vendeur": "Seller",
    " · Stock : ": " · Stock: ",
    "Produit approuvé.": "Product approved.",
    "Produit refusé.": "Product rejected."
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
      if (out.indexOf(k) !== -1) out = out.split(k).join(RAW[k]);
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
    var btn = document.getElementById("adminLangBtn");
    if (btn) btn.textContent = lang === "en" ? "Français" : "English";
  }

  function init() {
    var header = document.querySelector("header");
    if (header) {
      var btn = document.createElement("button");
      btn.id = "adminLangBtn";
      btn.type = "button";
      btn.className = "secondary";
      btn.style.cssText = "width:auto;padding:8px 14px;margin:8px 0 0";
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