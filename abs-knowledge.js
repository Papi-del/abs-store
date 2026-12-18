(function (window) {
  "use strict";

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // true when two words differ by at most one letter (typo tolerance)
  function within1(a, b) {
    if (a === b) return true;
    const la = a.length;
    const lb = b.length;
    if (Math.abs(la - lb) > 1) return false;
    let i = 0;
    let j = 0;
    let edits = 0;
    while (i < la && j < lb) {
      if (a[i] === b[j]) { i++; j++; continue; }
      edits++;
      if (edits > 1) return false;
      if (la > lb) i++;
      else if (lb > la) j++;
      else { i++; j++; }
    }
    edits += (la - i) + (lb - j);
    return edits <= 1;
  }

  const STOPWORDS = {};
  (
    "the an of for to in on at is are do does did you your me my we it this that and or with " +
    "what how which who where when can could would please have has any some much many there from about " +
    "le la les un une des du de et ou avec pour par sur dans est sont vous tu je mon ma mes ce cet cette " +
    "que qui quoi quel quelle quels quelles comment combien avez avoir voir sans pas"
  ).split(" ").forEach(function (w) { STOPWORDS[w] = true; });

  const ABS_KNOWLEDGE = {

    version: "3.0.0",

    // =====================================
    // 1. CORE BUSINESS INFORMATION
    // =====================================

    business: {
      name: "ABS Boutique",
      shortName: "ABS",
      type: "Online marketplace",
      homeCountry: "Niger",
      website: "https://papi-del.github.io/abs-store/",
      description: {
        en: "ABS Boutique is an online marketplace designed for Niger, connecting customers with sellers.",
        fr: "ABS Boutique est une marketplace en ligne pensée pour le Niger, mettant en relation les clients et les vendeurs."
      }
    },

    // Add your support email below when you have one, for example "support@yourdomain.com".
    support: {
      whatsapp: "+227 70 16 22 58",
      whatsappUrl: "https://wa.me/22770162258",
      email: ""
    },

    // =====================================
    // 2. LANGUAGES
    // =====================================

    languages: {
      supported: ["en", "fr"],
      default: "fr"
    },

    // =====================================
    // 3. COUNTRIES (change a status here when a country goes live)
    // =====================================

    countries: {
      NE: {
        name: "Niger",
        active: true,
        currency: "XOF",
        currencySymbol: "FCFA",
        language: ["fr", "en"]
      }
    },

    // "active" = ABS serves it now. Anything else = planned, not available yet.
    countryStatus: {
      NE: "active"
    },
    defaultCountryStatus: "planned",

    countryAliases: {
      NE: ["niger"],
      NG: ["nigeria"],
      ZA: ["south africa", "afrique du sud"],
      GM: ["gambia", "the gambia", "gambie"],
      GN: ["guinea", "guinee"],
      MA: ["morocco", "maroc"],
      ET: ["ethiopia", "ethiopie"],
      TZ: ["tanzania", "tanzanie"],
      UG: ["uganda", "ouganda"],
      GH: ["ghana"],
      SL: ["sierra leone"],
      MW: ["malawi"],
      SN: ["senegal"],
      CI: ["cote d ivoire", "ivory coast", "cote divoire"],
      KE: ["kenya"]
    },

    plannedRegions: ["Europe", "Asia"],

    getCountryStatus: function (code) {
      return this.countryStatus[code] || this.defaultCountryStatus;
    },

    addCountry: function (code, information) {
      this.countries[code.toUpperCase()] = information;
    },

    // =====================================
    // 4. DELIVERY AND CATEGORIES
    // =====================================

    cities: ["Niamey", "Maradi", "Zinder", "Agadez", "Tahoua", "Dosso", "Diffa", "Tillaberi"],

    delivery: {
      niamey: 1000,
      currency: "FCFA",
      provisional: true
    },

    categories: [
      { id: "perfumes", en: "Perfumes", fr: "Parfums" },
      { id: "bags", en: "Bags", fr: "Sacs" },
      { id: "shoes", en: "Shoes", fr: "Chaussures" },
      { id: "beauty", en: "Beauty care", fr: "Soins de beauté" }
    ],

    // =====================================
    // 5. KNOWLEDGE MODULES
    // =====================================

    modules: {},

    registerModule: function (name, entries) {
      if (!name || !Array.isArray(entries)) {
        throw new Error("Invalid ABS knowledge module.");
      }
      this.modules[name] = entries;
      return true;
    },

    addKnowledge: function (moduleName, entry) {
      if (!this.modules[moduleName]) {
        this.modules[moduleName] = [];
      }
      this.modules[moduleName].push(entry);
      return true;
    },

    getModule: function (name) {
      return this.modules[name] || [];
    },

    getAllKnowledge: function () {
      return Object.values(this.modules).flat();
    },

    // =====================================
    // 6. THE KNOWLEDGE ITSELF
    // =====================================

    initialize: function () {

      const E = function (id, keywords, en, fr) {
        return { id: id, keywords: keywords, answers: { en: en, fr: fr } };
      };

      this.registerModule("business", [
        E("about-abs",
          ["about abs", "what is abs", "what is abs boutique", "who are you", "who is abs", "a propos", "qui etes vous", "c est quoi abs", "qu est ce qu abs"],
          "ABS Boutique is an online marketplace designed for Niger. Independent sellers list their products, and customers can browse, order with or without an account, and track their orders.",
          "ABS Boutique est une marketplace en ligne pensée pour le Niger. Des vendeurs indépendants y présentent leurs produits, et les clients peuvent parcourir, commander avec ou sans compte, et suivre leurs commandes."),
        E("what-sell",
          ["what do you sell", "what can i buy", "what do you offer", "que vendez vous", "que proposez vous"],
          "ABS currently has perfumes, bags, shoes and beauty care. More categories can be added over time. Ask me to show a category or a product.",
          "ABS propose actuellement des parfums, des sacs, des chaussures et des soins de beauté. D'autres catégories pourront être ajoutées. Demandez-moi de montrer une catégorie ou un produit."),
        E("how-it-works",
          ["how does abs work", "how it works", "how does it work", "comment ca marche", "comment fonctionne abs", "comment ca fonctionne"],
          "Customers browse the shop, add products to the cart, confirm an order (with or without an account) and follow it with a tracking code. Sellers apply, are approved by ABS, add products that ABS reviews before they appear in the shop, and see the orders for their products.",
          "Les clients parcourent la boutique, ajoutent des produits au panier, confirment une commande (avec ou sans compte) et la suivent avec un code de suivi. Les vendeurs font une demande, sont approuvés par ABS, ajoutent des produits qu'ABS examine avant leur publication, et voient les commandes de leurs produits."),
        E("website",
          ["website", "website link", "open abs", "site web", "lien du site"],
          "Visit ABS Boutique at https://papi-del.github.io/abs-store/",
          "Visitez ABS Boutique sur https://papi-del.github.io/abs-store/")
      ]);

      this.registerModule("products", [
        E("browse-products",
          ["browse", "catalogue", "catalog", "shop", "boutique", "all products", "tous les produits"],
          "Open Shop from the menu to see all products with their prices, and use the category buttons to filter. You can also ask me about a product by name.",
          "Ouvrez Boutique depuis le menu pour voir tous les produits avec leurs prix, et utilisez les boutons de catégorie pour filtrer. Vous pouvez aussi me demander un produit par son nom."),
        E("categories",
          ["categories", "category", "categorie", "categories de produits"],
          "ABS currently has perfumes, bags, shoes and beauty care. Ask me to show any category.",
          "ABS propose actuellement des parfums, des sacs, des chaussures et des soins de beauté. Demandez-moi de montrer une catégorie."),
        E("photos",
          ["photos", "images", "pictures", "product photos", "photo produit", "images provisoires"],
          "Some images in the shop are temporary presentation images. Real product photos replace them when the stock arrives.",
          "Certaines images de la boutique sont des images de présentation provisoires. Les photos des produits réels les remplaceront après approvisionnement."),
        E("availability",
          ["in stock", "availability", "out of stock", "stock", "disponibilite", "en stock", "rupture"],
          "I can tell you which products are listed in the shop right now, with their prices. For the availability of a specific order, please contact support.",
          "Je peux vous dire quels produits sont actuellement affichés dans la boutique, avec leurs prix. Pour la disponibilité liée à une commande précise, contactez le support.")
      ]);

      this.registerModule("customers", [
        E("customer-account",
          ["account", "register", "sign up", "signup", "create account", "login", "log in", "sign in", "connexion", "inscription", "creer un compte", "compte"],
          "Open the menu and tap My account, then enter your email and password to create an account or log in. You can also order without an account.",
          "Ouvrez le menu et appuyez sur Mon compte, puis entrez votre e-mail et votre mot de passe pour créer un compte ou vous connecter. Vous pouvez aussi commander sans compte."),
        E("guest-order",
          ["guest checkout", "without account", "without an account", "no account", "guest", "sans compte", "invite"],
          "You can order without an account. Just add products to your cart and fill in the checkout form.",
          "Vous pouvez commander sans compte. Ajoutez simplement des produits au panier et remplissez le formulaire de commande."),
        E("forgot-password",
          ["forgot password", "forgot my password", "reset password", "password reset", "mot de passe oublie", "reinitialiser", "oublie mon mot de passe"],
          "Sellers can tap Forgot password? on the seller login page to receive a reset link by email. For a customer account password, please contact support.",
          "Les vendeurs peuvent appuyer sur Mot de passe oublié ? sur la page de connexion vendeur pour recevoir un lien par e-mail. Pour le mot de passe d'un compte client, contactez le support."),
        E("order-history",
          ["order history", "my orders", "previous orders", "past orders", "historique", "mes commandes", "commandes precedentes"],
          "Order history inside customer accounts is not available yet. You can follow any order with its tracking code on the tracking page.",
          "L'historique des commandes dans les comptes clients n'est pas encore disponible. Vous pouvez suivre toute commande avec son code de suivi sur la page de suivi."),
        E("data-privacy",
          ["privacy", "personal data", "my data", "confidentialite", "donnees personnelles", "vie privee"],
          "Your order details are used to process your order. The public tracking page shows only the order number, city, items, total and status, never your name, phone number or address.",
          "Vos informations de commande servent à traiter votre commande. La page de suivi publique n'affiche que le numéro de commande, la ville, les articles, le total et le statut, jamais votre nom, votre téléphone ou votre adresse.")
      ]);

      this.registerModule("orders", [
        E("placing-orders",
          ["how to order", "how do i order", "how can i order", "place an order", "place order", "make an order", "how to buy", "how do i buy", "checkout", "comment commander", "passer commande", "passer une commande", "comment acheter", "commander"],
          "To place an order: add your products to the cart, fill in the checkout form (name, phone, city, address, payment and delivery), then tap Confirm order. You receive an order number and a tracking code: keep the tracking code safe.",
          "Pour commander : ajoutez vos produits au panier, remplissez le formulaire de commande (nom, téléphone, ville, adresse, paiement et livraison), puis appuyez sur Confirmer la commande. Vous recevez un numéro de commande et un code de suivi : gardez bien ce code."),
        E("order-confirmation",
          ["order confirmation", "confirmation", "order number", "confirmation de commande", "numero de commande"],
          "After you confirm an order, ABS shows an order number, a tracking code and a tracking link. Keep the tracking code to follow your order.",
          "Après avoir confirmé une commande, ABS affiche un numéro de commande, un code de suivi et un lien de suivi. Gardez le code de suivi pour suivre votre commande."),
        E("order-tracking",
          ["track my order", "track order", "tracking", "where is my order", "order status", "suivre ma commande", "suivi", "statut de ma commande", "ou est ma commande"],
          "To track an order, open the menu, tap Track my order and enter your 20-character tracking code. You can also paste your tracking code right here in the chat and I will check it.",
          "Pour suivre une commande, ouvrez le menu, appuyez sur Suivre ma commande et entrez votre code de suivi de 20 caractères. Vous pouvez aussi coller votre code de suivi ici dans le chat et je le vérifierai."),
        E("order-statuses",
          ["order statuses", "order stages", "status meaning", "what does confirmed mean", "etapes de la commande", "statuts"],
          "An order moves through these steps: order received, confirmed, being prepared, dispatched and delivered. A cancelled order is shown as cancelled.",
          "Une commande passe par ces étapes : reçue, confirmée, en préparation, expédiée et livrée. Une commande annulée est indiquée comme annulée."),
        E("lost-code",
          ["lost tracking code", "lost my code", "forgot tracking code", "lost code", "code de suivi perdu", "perdu mon code"],
          "If you lost your tracking code, please contact support and have your order number ready.",
          "Si vous avez perdu votre code de suivi, contactez le support en gardant votre numéro de commande à portée de main."),
        E("cancel-order",
          ["cancel order", "cancel my order", "cancellation", "annuler ma commande", "annuler commande", "annulation"],
          "To cancel an order, please contact support as soon as possible with your order number. Our cancellation policy is being finalised.",
          "Pour annuler une commande, contactez le support dès que possible avec votre numéro de commande. Notre politique d'annulation est en cours de finalisation.")
      ]);

      this.registerModule("sellers", [
        E("become-seller",
          ["become a seller", "seller registration", "sell on abs", "start selling", "open a shop", "register as seller", "devenir vendeur", "inscription vendeur", "vendre sur abs", "ouvrir une boutique"],
          "To sell on ABS, open the menu and tap Become a seller. Create your seller account with your shop name, phone, email and password. ABS reviews each application, and you can log in to the seller area after approval.",
          "Pour vendre sur ABS, ouvrez le menu et appuyez sur Devenir vendeur. Créez votre compte vendeur avec le nom de votre boutique, votre téléphone, votre e-mail et votre mot de passe. ABS examine chaque demande, et vous pouvez accéder à l'espace vendeur après approbation."),
        E("seller-login",
          ["seller login", "seller log in", "seller account", "vendor login", "connexion vendeur", "compte vendeur"],
          "Open the menu and tap Seller login, then enter your email and password. Only approved sellers can enter. If your application is still pending, you will see a waiting message.",
          "Ouvrez le menu et appuyez sur Connexion vendeur, puis entrez votre e-mail et votre mot de passe. Seuls les vendeurs approuvés peuvent entrer. Si votre demande est en attente, un message vous l'indiquera."),
        E("seller-approval",
          ["seller approval", "seller application", "application status", "approbation vendeur", "demande vendeur", "pending approval", "en attente d approbation"],
          "Seller applications are reviewed by the ABS administrator. You can log in to the seller area once your application is approved.",
          "Les demandes des vendeurs sont examinées par l'administrateur ABS. Vous pouvez accéder à l'espace vendeur une fois votre demande approuvée."),
        E("seller-products",
          ["upload products", "add products", "add a product", "seller products", "list products", "ajouter produits", "ajouter un produit", "produits vendeur", "mettre en vente"],
          "Approved sellers add products from the seller dashboard: name, category, price, stock, photo and description. ABS reviews each product before it appears in the shop.",
          "Les vendeurs approuvés ajoutent leurs produits depuis le tableau de bord vendeur : nom, catégorie, prix, stock, photo et description. ABS examine chaque produit avant sa publication dans la boutique."),
        E("seller-orders",
          ["seller orders", "commandes vendeur", "orders as a seller"],
          "Sellers see the orders that contain their products in My orders on the seller dashboard. Updating order statuses from the seller dashboard is not available yet.",
          "Les vendeurs voient les commandes contenant leurs produits dans Mes commandes sur le tableau de bord vendeur. La mise à jour des statuts depuis le tableau de bord vendeur n'est pas encore disponible."),
        E("seller-fees",
          ["seller fees", "commission", "how much does it cost to sell", "cost to sell", "frais vendeur", "commission vendeur"],
          "Commissions, subscriptions, featured listings and advertising are planned features. None of them is billed through the platform yet.",
          "Les commissions, abonnements, annonces mises en avant et publicités sont des fonctionnalités prévues. Aucune n'est facturée via la plateforme pour le moment."),
        E("seller-payouts",
          ["payout", "payouts", "get paid", "seller earnings", "revenus vendeur", "paiement vendeur"],
          "Seller payouts and financial reports are planned but not available yet.",
          "Les versements aux vendeurs et les rapports financiers sont prévus mais pas encore disponibles."),
                E("sold-by",
          ["sold by", "shop name", "seller name", "vendu par", "nom de la boutique"],
          "Products from independent sellers show the seller's shop name when you open the product. ABS's own products have no seller line.",
          "Les produits des vendeurs indépendants affichent le nom de leur boutique lorsque vous ouvrez le produit. Les produits d'ABS n'ont pas de ligne vendeur.")
      ]);

      this.registerModule("delivery", [
        E("delivery-fee",
          ["delivery fee", "delivery cost", "delivery price", "shipping cost", "delivery charges", "how much is delivery", "how much is the delivery", "how much does delivery cost", "frais de livraison", "cout de livraison", "prix de la livraison", "tarif livraison", "combien coute la livraison", "combien pour la livraison"],
          "Delivery in Niamey currently costs 1,000 FCFA (provisional rate). For other cities, the fee is confirmed according to the destination. Contact support for a quote.",
          "La livraison à Niamey coûte actuellement 1 000 FCFA (tarif provisoire). Pour les autres villes, les frais sont confirmés selon la destination. Contactez le support pour un devis."),
        E("delivery-info",
          ["delivery", "deliver", "shipping", "livraison", "livrer", "expedition"],
          "At checkout you choose your city and either Home delivery or Pickup arranged with ABS. Delivery in Niamey costs 1,000 FCFA (provisional); other destinations are confirmed.",
          "Au moment de la commande, vous pouvez choisir Niamey, Maradi, Zinder, Agadez, Tahoua, Dosso, Diffa, Tillabéri ou Autre ville. Les frais pour Niamey sont de 1 000 FCFA (provisoire) ; les autres destinations sont confirmées."),
        E("delivery-time",
          ["delivery time", "how long", "how many days", "delivery delay", "delai de livraison", "combien de temps", "quand vais je recevoir"],
          "I don't have a fixed delivery time. Delivery arrangements are confirmed for each order, and you can follow your order with your tracking code. For a specific order, please contact support.",
          "Je n'ai pas de délai de livraison fixe. Les modalités de livraison sont confirmées pour chaque commande, et vous pouvez suivre votre commande avec votre code de suivi. Pour une commande précise, contactez le support."),
        E("pickup",
          ["pickup", "pick up", "collect", "retrait", "retirer"],
          "At checkout you can choose Pickup arranged with ABS instead of Home delivery.",
          "Au moment de la commande, vous pouvez choisir le Retrait convenu avec ABS à la place de la Livraison à domicile.")
      ]);

      this.registerModule("payments", [
        E("payment-methods",
          ["payment", "payment method", "payment methods", "pay", "cash on delivery", "mobile payment", "paiement", "moyen de paiement", "moyens de paiement", "payer", "paiement a la livraison", "paiement mobile"],
          "At checkout you can choose Cash on delivery, Mobile payment or Other. The website itself does not take online payments.",
          "Au moment de la commande, vous pouvez choisir Paiement à la livraison, Paiement mobile ou Autre. Le site ne prend pas de paiement en ligne."),
        E("mobile-money",
          ["mobile money", "orange money", "moov money", "airtel money", "m pesa"],
          "Mobile payment is one of the options at checkout. I don't have the list of supported providers, so please contact support for the details.",
          "Le paiement mobile est l'une des options au moment de la commande. Je n'ai pas la liste des opérateurs pris en charge, contactez donc le support pour les détails."),
        E("payment-problem",
          ["payment problem", "payment failed", "payment issue", "paid but", "probleme de paiement", "paiement echoue", "j ai paye"],
          "The website does not take online payments, so nothing is charged when you confirm an order. For any payment problem, please contact support with your order number.",
          "Le site ne prend pas de paiement en ligne, donc rien n'est débité lorsque vous confirmez une commande. Pour tout problème de paiement, contactez le support avec votre numéro de commande.")
      ]);

      this.registerModule("support", [
        E("contact-support",
          ["help", "support", "contact", "contact us", "customer service", "human", "agent", "whatsapp", "phone number", "aide", "assistance", "service client", "contactez nous", "numero de telephone", "parler a quelqu un", "parler a un humain", "talk to someone"],
          "You can contact the ABS team on WhatsApp at +227 70 16 22 58.",
          "Vous pouvez contacter l'équipe ABS sur WhatsApp au +227 70 16 22 58.")
      ]);

      this.registerModule("policies", [
        E("returns",
          ["return", "returns", "refund", "refunds", "exchange", "retour", "retours", "remboursement", "rembourser", "echange"],
          "Our return and refund policy is being finalised. For now, please contact support about any return or refund.",
          "Notre politique de retour et de remboursement est en cours de finalisation. Pour l'instant, contactez le support pour tout retour ou remboursement.")
      ]);

      this.registerModule("navigation", [
        E("menu",
          ["menu", "navigation", "navigate", "sidebar", "where do i find", "comment naviguer", "menu principal", "ou trouver"],
          "Tap ☰ (top left) for the main menu: Home, All products, My cart, Place an order, Track my order, My account, categories, customer service and the seller area. Tap ⋮ (top right) for Language, Appearance, Share ABS, Help, About and Privacy.",
          "Appuyez sur ☰ (en haut à gauche) pour le menu principal : Accueil, Tous les produits, Mon panier, Passer commande, Suivre ma commande, Mon compte, catégories, service client et espace vendeur. Appuyez sur ⋮ (en haut à droite) pour Langue, Apparence, Partager ABS, Aide, À propos et Confidentialité."),
        E("change-language",
          ["change language", "change the language", "language", "langue", "changer la langue", "changer de langue"],
          "Tap ⋮ at the top right, then Language, to switch between English and French. You can also type English please or en français in this chat.",
          "Appuyez sur ⋮ en haut à droite, puis Langue, pour passer du français à l'anglais. Vous pouvez aussi écrire en français ou English please dans ce chat."),
        E("appearance",
          ["dark mode", "light mode", "theme", "appearance", "mode sombre", "mode clair", "apparence"],
          "Tap ⋮ at the top right, then Appearance, to switch between dark and light mode.",
          "Appuyez sur ⋮ en haut à droite, puis Apparence, pour passer du mode sombre au mode clair."),
        E("cart",
          ["cart", "basket", "my cart", "panier", "mon panier", "quantity", "quantite", "remove from cart", "retirer du panier"],
          "Tap Add to cart on a product. The 🛒 button at the top shows how many items you have, and your cart with quantity controls is in the Your cart section below the products.",
          "Appuyez sur Ajouter au panier sur un produit. Le bouton 🛒 en haut indique le nombre d'articles, et votre panier avec les boutons de quantité se trouve dans la section Votre panier sous les produits."),
        E("install-app",
          ["install", "add to home screen", "home screen", "android app", "mobile app", "application", "app", "installer", "ecran d accueil", "application mobile"],
          "You can add ABS to your phone's home screen from your browser menu (Add to Home screen). A dedicated Android app is planned.",
          "Vous pouvez ajouter ABS à l'écran d'accueil de votre téléphone depuis le menu de votre navigateur (Ajouter à l'écran d'accueil). Une application Android dédiée est prévue."),
        E("offline",
          ["offline", "no internet", "without internet", "hors ligne", "sans internet", "sans connexion"],
          "The shop can open from saved pages when you are offline, but ordering, tracking and login need an internet connection.",
          "La boutique peut s'ouvrir à partir de pages enregistrées hors ligne, mais commander, suivre une commande et se connecter nécessitent une connexion internet."),
        E("share-abs",
          ["share abs", "share the site", "partager abs", "partager le site", "share"],
          "Tap ⋮ at the top right, then Share ABS, to share the link.",
          "Appuyez sur ⋮ en haut à droite, puis Partager ABS, pour partager le lien.")
      ]);

      this.registerModule("future-features", [
        E("subscriptions",
          ["subscription", "subscriptions", "premium seller", "abonnement", "abonnements", "vendeur premium"],
          "Seller subscriptions are planned but not active yet.",
          "Les abonnements vendeurs sont prévus mais pas encore actifs."),
        E("advertising",
          ["advertising", "advertise", "ads", "promote", "promotion", "featured", "featured listing", "publicite", "promouvoir", "mise en avant"],
          "Promotion, featured listings and advertising for sellers are planned but not active yet.",
          "La promotion, les annonces mises en avant et la publicité pour les vendeurs sont prévues mais pas encore actives."),
        E("notifications",
          ["notification", "notifications", "email notification", "alerts", "notifs"],
          "In-app and email notifications are being developed and are not available yet. For now, use your tracking code to follow your order.",
          "Les notifications dans l'application et par e-mail sont en cours de développement et ne sont pas encore disponibles. Pour l'instant, utilisez votre code de suivi pour suivre votre commande."),
        E("expansion",
          ["expansion", "expand", "other countries", "new countries", "international", "internationally", "expansion internationale", "autres pays", "nouveaux pays"],
          "ABS starts in Niger and plans to grow to other African countries, then Europe and Asia. Only Niger is active today, and I don't have launch dates.",
          "ABS démarre au Niger et prévoit de s'étendre à d'autres pays africains, puis à l'Europe et à l'Asie. Seul le Niger est actif aujourd'hui, et je n'ai pas de dates de lancement.")
      ]);
    },

    // =====================================
    // 7. LIVE PRODUCT CONNECTION
    // =====================================

    getProducts: async function () {
      let list = [];

      if (typeof window.absGetProducts === "function") {
        list = await window.absGetProducts();
      } else if (Array.isArray(window.ABS_PRODUCTS)) {
        list = window.ABS_PRODUCTS;
      }

      return Array.isArray(list) ? list.filter(function (p) { return p && p.name; }) : [];
    },

    searchProducts: async function (query) {
      const products = await this.getProducts();
      const words = normalize(query).split(" ").filter(function (w) {
        return w.length >= 3 && !STOPWORDS[w];
      });

      if (!words.length) return [];

      const scored = [];

      products.forEach(function (product) {
        const hay = normalize([
          product.name,
          product.category,
          product.cat,
          product.description,
          product.shopName
        ].join(" "));
        const hayTokens = hay.split(" ");

        let score = 0;
        words.forEach(function (w) {
          if (hay.indexOf(w) !== -1) {
            score += 2;
          } else if (w.length >= 5 && hayTokens.some(function (t) { return t.length >= 4 && within1(t, w); })) {
            score += 1;
          }
        });

        if (score > 0) scored.push({ product: product, score: score });
      });

      return scored
        .sort(function (a, b) { return b.score - a.score; })
        .map(function (item) { return item.product; });
    },

    // =====================================
    // 8. KNOWLEDGE SEARCH
    // =====================================

    searchKnowledge: function (question, language) {
      const lang = language === "fr" ? "fr" : "en";
      const query = normalize(question);
      const padded = " " + query + " ";
      const tokens = query ? query.split(" ") : [];
      const results = [];

      this.getAllKnowledge().forEach(function (entry) {
        let score = 0;

        (entry.keywords || []).forEach(function (keyword) {
          const term = normalize(keyword);
          if (!term) return;

          if (term.indexOf(" ") !== -1) {
            if (padded.indexOf(" " + term + " ") !== -1) {
              score += term.split(" ").length * 2;
            }
          } else if (tokens.some(function (t) {
            return t === term || (term.length >= 6 && t.length >= 5 && within1(t, term));
          })) {
            score += 1;
          }
        });

        if (score > 0) {
          results.push({
            id: entry.id,
            score: score,
            answer: entry.answers ? entry.answers[lang] : null
          });
        }
      });

      return results.sort(function (a, b) {
        return b.score - a.score;
      });
    },

    findAnswer: function (question, language) {
      const results = this.searchKnowledge(question, language);

      if (!results.length || !results[0].answer) {
        return null;
      }

      return {
        intent: results[0].id,
        answer: results[0].answer
      };
    }

  };

  ABS_KNOWLEDGE.utils = {
    normalize: normalize,
    within1: within1,
    stopwords: STOPWORDS
  };

  ABS_KNOWLEDGE.initialize();

  window.ABS_KNOWLEDGE = ABS_KNOWLEDGE;

})(window);