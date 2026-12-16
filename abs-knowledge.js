
(function (window) {
  "use strict";

  const ABS_KNOWLEDGE = {

    version: "2.0.0",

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

    // =====================================
    // 2. LANGUAGES
    // =====================================

    languages: {
      supported: ["en", "fr"],
      default: "en"
    },

    // =====================================
    // 3. COUNTRIES AND CURRENCIES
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

    // New countries can be added later.
    addCountry: function (code, information) {
      this.countries[code.toUpperCase()] = information;
    },

    // =====================================
    // 4. PRODUCT CATEGORIES
    // =====================================

    categories: [
      { id: "perfumes", en: "Perfumes", fr: "Parfums" },
      { id: "bags", en: "Bags", fr: "Sacs" },
      { id: "shoes", en: "Shoes", fr: "Chaussures" },
      { id: "beauty", en: "Beauty care", fr: "Soins de beauté" }
    ],

    // =====================================
    // 5. MARKETPLACE KNOWLEDGE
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
    // 6. CORE KNOWLEDGE
    // =====================================

    initialize: function () {

      this.registerModule("business", [
        {
          id: "about-abs",
          keywords: ["about abs", "what is abs", "who are you", "à propos", "qui êtes vous"],
          answers: {
            en: "ABS Boutique is an online marketplace designed for Niger, connecting customers and sellers.",
            fr: "ABS Boutique est une marketplace en ligne pensée pour le Niger, qui met en relation les clients et les vendeurs."
          }
        }
      ]);

      this.registerModule("products", [
        {
          id: "browse-products",
          keywords: ["products", "shop", "catalogue", "articles", "produits", "boutique"],
          answers: {
            en: "Explore the ABS shop to discover available products and their prices.",
            fr: "Explorez la boutique ABS pour découvrir les produits disponibles et leurs prix."
          }
        },
        {
          id: "product-categories",
          keywords: ["categories", "perfumes", "bags", "shoes", "beauty", "catégories", "parfums", "sacs", "chaussures"],
          answers: {
            en: "ABS currently organizes products into perfumes, bags, shoes and beauty care.",
            fr: "ABS organise actuellement ses produits en parfums, sacs, chaussures et soins de beauté."
          }
        }
      ]);

      this.registerModule("customers", [
        {
          id: "customer-account",
          keywords: ["account", "register", "login", "sign up", "compte", "inscription", "connexion"],
          answers: {
            en: "Visit the My Account section to access the available customer account options.",
            fr: "Visitez la section Mon compte pour accéder aux options de votre compte client."
          }
        },
        {
          id: "guest-order",
          keywords: ["guest checkout", "without account", "no account", "sans compte", "invité"],
          answers: {
            en: "ABS supports guest ordering, allowing customers to place orders without creating an account.",
            fr: "ABS permet aux clients de passer des commandes sans créer de compte."
          }
        }
      ]);

      this.registerModule("orders", [
        {
          id: "placing-orders",
          keywords: ["place order", "how to order", "buy", "checkout", "commander", "passer commande", "acheter"],
          answers: {
            en: "Add products to your cart, proceed to checkout, provide the required details and confirm your order.",
            fr: "Ajoutez les produits à votre panier, passez à la commande, renseignez les informations demandées et confirmez."
          }
        },
        {
          id: "order-confirmation",
          keywords: ["order confirmation", "confirmation", "order number", "confirmation de commande"],
          answers: {
            en: "After a successful order, ABS provides an order confirmation and tracking information.",
            fr: "Après une commande réussie, ABS fournit une confirmation et des informations de suivi."
          }
        },
        {
          id: "order-tracking",
          keywords: ["track order", "tracking", "where is my order", "suivi", "suivre ma commande"],
          answers: {
            en: "Visit the order tracking page and enter your tracking code to check your order status.",
            fr: "Visitez la page de suivi et entrez votre code de suivi pour vérifier le statut de votre commande."
          }
        }
      ]);

      this.registerModule("sellers", [
        {
          id: "become-seller",
          keywords: ["become a seller", "seller registration", "sell on abs", "devenir vendeur", "inscription vendeur"],
          answers: {
            en: "Interested in selling on ABS? Use the Become a Seller section to submit your application. Approval is required before selling.",
            fr: "Vous souhaitez vendre sur ABS ? Utilisez la section Devenir vendeur pour soumettre votre demande. Une approbation est nécessaire avant de vendre."
          }
        },
        {
          id: "seller-approval",
          keywords: ["seller approval", "seller application", "application status", "approbation vendeur", "demande vendeur"],
          answers: {
            en: "Seller applications are subject to ABS administrator approval.",
            fr: "Les demandes des vendeurs sont soumises à l'approbation de l'administrateur ABS."
          }
        },
        {
          id: "seller-products",
          keywords: ["seller products", "upload products", "add products", "ajouter produits", "produits vendeur"],
          answers: {
            en: "Seller product listings are subject to the applicable ABS approval process.",
            fr: "Les produits proposés par les vendeurs sont soumis au processus d'approbation applicable d'ABS."
          }
        }
      ]);

      this.registerModule("delivery", [
        {
          id: "delivery-niamey",
          keywords: ["delivery", "shipping", "delivery fee", "livraison", "frais de livraison"],
          answers: {
            en: "The provisional delivery fee for Niamey is 1,000 FCFA. Fees for other destinations should be confirmed.",
            fr: "Les frais de livraison provisoires à Niamey sont de 1 000 FCFA. Les frais pour les autres destinations doivent être confirmés."
          }
        }
      ]);

      this.registerModule("payments", [
        {
          id: "payment-information",
          keywords: ["payment", "pay", "payment method", "paiement", "payer", "moyen de paiement"],
          answers: {
            en: "Check the checkout page for the payment methods currently available for your order.",
            fr: "Consultez la page de commande pour connaître les moyens de paiement actuellement disponibles."
          }
        }
      ]);

      this.registerModule("support", [
        {
          id: "customer-support",
          keywords: ["help", "support", "contact", "customer service", "aide", "assistance", "service client"],
          answers: {
            en: "For assistance with an order or another ABS service, contact the ABS customer support team.",
            fr: "Pour obtenir de l'aide concernant une commande ou un service ABS, contactez le service client ABS."
          }
        }
      ]);

      this.registerModule("platform", [
        {
          id: "website",
          keywords: ["website", "website link", "open abs", "site web", "lien du site"],
          answers: {
            en: "Visit ABS Boutique at https://papi-del.github.io/abs-store/",
            fr: "Visitez ABS Boutique sur https://papi-del.github.io/abs-store/"
          }
        }
      ]);

      this.registerModule("future-features", [
        {
          id: "subscriptions",
          keywords: ["seller subscription", "subscription", "abonnement vendeur"],
          answers: {
            en: "Seller subscription services are part of the planned ABS marketplace expansion. Check with ABS for current availability.",
            fr: "Les abonnements vendeurs font partie du développement prévu de la marketplace ABS. Contactez ABS pour connaître leur disponibilité."
          }
        },
        {
          id: "advertising",
          keywords: ["advertising", "promote products", "featured products", "publicité", "promouvoir"],
          answers: {
            en: "ABS plans to support promotional and advertising opportunities for sellers. Availability will be announced when launched.",
            fr: "ABS prévoit des possibilités de promotion et de publicité pour les vendeurs. Leur disponibilité sera annoncée lors du lancement."
          }
        }
      ]);
    },

    // =====================================
    // 7. LIVE PRODUCT CONNECTION
    // =====================================

    getProducts: async function () {
      if (typeof window.absGetProducts === "function") {
        return await window.absGetProducts();
      }

      if (Array.isArray(window.ABS_PRODUCTS)) {
        return window.ABS_PRODUCTS;
      }

      return [];
    },

    searchProducts: async function (query) {
      const products = await this.getProducts();
      const term = normalize(query);

      if (!term) return [];

      return products.filter(function (product) {
        const searchable = [
          product.name,
          product.title,
          product.category,
          product.cat,
          product.description,
          product.brand
        ].join(" ");

        return normalize(searchable).includes(term);
      });
    },

    // =====================================
    // 8. KNOWLEDGE SEARCH
    // =====================================

    searchKnowledge: function (question, language) {
      const lang = language === "fr" ? "fr" : "en";
      const query = normalize(question);
      const results = [];

      this.getAllKnowledge().forEach(function (entry) {
        let score = 0;

        (entry.keywords || []).forEach(function (keyword) {
          const term = normalize(keyword);

          if (term && query.includes(term)) {
            score += term.split(" ").length;
          }
        });

        if (score > 0) {
          results.push({
            id: entry.id,
            score: score,
            answer: entry.answers
              ? entry.answers[lang]
              : null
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

  // =====================================
  // 9. SHARED UTILITIES
  // =====================================

  function normalize(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\w\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // =====================================
  // 10. INITIALIZE AND EXPOSE
  // =====================================

  ABS_KNOWLEDGE.initialize();

  window.ABS_KNOWLEDGE = ABS_KNOWLEDGE;

})(window);
