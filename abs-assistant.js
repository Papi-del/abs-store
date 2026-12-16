
(function (window) {
  "use strict";

  const Knowledge = window.ABS_KNOWLEDGE;

  if (!Knowledge) {
    console.error("ABS Knowledge System not found.");
    return;
  }

  const ABS_ASSISTANT = {

    version: "1.0.0",
    name: "ABS Assistant",

    language: "en",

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

      this.language = language;
      return true;
    },

    getLanguage: function () {
      return this.language;
    },

    // =====================================
    // MAIN MESSAGE PROCESSOR
    // =====================================

    sendMessage: async function (message) {

      const text = String(message || "").trim();

      if (!text) {
        return this.response(
          this.language === "fr"
            ? "Veuillez saisir votre message."
            : "Please enter a message."
        );
      }

      this.history.push({
        role: "user",
        message: text,
        timestamp: new Date().toISOString()
      });

      let result = await this.processMessage(text);

      this.history.push({
        role: "assistant",
        message: result.message,
        timestamp: new Date().toISOString()
      });

      if (this.history.length > this.settings.maxHistory) {
        this.history = this.history.slice(
          -this.settings.maxHistory
        );
      }

      return result;
    },

    // =====================================
    // MESSAGE UNDERSTANDING
    // =====================================

    processMessage: async function (message) {

      const query = this.normalize(message);

      // Greetings
      if (this.matches(query, [
        "hello", "hi", "hey", "good morning",
        "good afternoon", "good evening",
        "bonjour", "salut", "bonsoir"
      ])) {
        return this.response(
          this.language === "fr"
            ? "Bonjour ! Bienvenue chez ABS Boutique. Comment puis-je vous aider ?"
            : "Hello! Welcome to ABS Boutique. How can I help you today?"
        );
      }

      // Thanks
      if (this.matches(query, [
        "thank you", "thanks", "merci"
      ])) {
        return this.response(
          this.language === "fr"
            ? "Avec plaisir ! Nous sommes heureux de vous aider."
            : "You're welcome! We're happy to help."
        );
      }

      // Product search
      if (this.matches(query, [
        "find product", "search product",
        "show products", "looking for",
        "find me", "recherche produit",
        "chercher produit", "montrez les produits"
      ])) {
        const products = await Knowledge.searchProducts(message);

        if (products.length) {
          return this.response(
            this.language === "fr"
              ? "Voici les produits correspondants."
              : "Here are the matching products.",
            {
              type: "products",
              products: products.slice(
                0,
                this.settings.productResults
              )
            }
          );
        }

        return this.response(
          this.language === "fr"
            ? "Je n'ai pas trouvé de produit correspondant. Essayez un autre terme."
            : "I couldn't find a matching product. Try another search term."
        );
      }
      // How to place an order
      if (this.matches(query, [
        "how can i place an order",
        "how do i place an order",
        "how to place an order",
        "how can i order",
        "how do i order",
        "how to order",
        "how can i buy",
        "how do i buy",
        "place an order",
        "make an order",
        "how does checkout work",
        "passer une commande",
        "comment commander",
        "comment passer une commande",
        "comment acheter"
      ])) {
        return this.response(
          this.language === "fr"
            ? "Pour commander, ajoutez les produits à votre panier, remplissez le formulaire de commande et confirmez votre commande via WhatsApp."
            : "To place an order, add your products to the cart, complete the checkout form and confirm your order through WhatsApp."
        );
      }
      // Order tracking handoff
      if (this.matches(query, [
        "track my order",
        "track order",
        "order tracking",
        "suivre ma commande",
        "suivi de commande"
      ])) {
        return this.response(
          this.language === "fr"
            ? "Pour suivre votre commande, ouvrez la page de suivi ABS et saisissez votre code de suivi."
            : "To track your order, open the ABS tracking page and enter your tracking code.",
          {
            type: "tracking",
            url: "track.html"
          }
        );
      }

      // Contact support
      if (this.matches(query, [
        "contact support",
        "talk to someone",
        "human support",
        "contact customer service",
        "parler à quelqu'un",
        "contacter le service client"
      ])) {
        return this.response(
          this.language === "fr"
            ? "Vous pouvez contacter notre équipe d'assistance sur WhatsApp."
            : "You can contact our support team through WhatsApp.",
          {
            type: "support",
            url: "https://wa.me/22770162258"
          }
        );
      }

      // General knowledge search
      const knowledgeResult = Knowledge.findAnswer(
        message,
        this.language
      );

      if (knowledgeResult) {
        return this.response(
          knowledgeResult.answer,
          {
            type: "knowledge",
            intent: knowledgeResult.intent
          }
        );
      }

      // Unknown questions
      return this.response(
        this.language === "fr"
          ? "Je n'ai pas encore suffisamment d'informations pour répondre à cette question. Contactez notre équipe d'assistance pour obtenir de l'aide."
          : "I don't have enough information to answer that question yet. Please contact our support team for assistance.",
        {
          type: "fallback",
          support: true
        }
      );
    },

    // =====================================
    // RESPONSE FORMAT
    // =====================================

    response: function (message, extra) {

      return Object.assign({
        success: true,
        assistant: this.name,
        language: this.language,
        message: message,
        timestamp: new Date().toISOString()
      }, extra || {});

    },

    // =====================================
    // TEXT UTILITIES
    // =====================================

    normalize: function (value) {
      return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    },

    matches: function (query, keywords) {
      return keywords.some(function (keyword) {
        const normalized = ABS_ASSISTANT.normalize(keyword);

        return query === normalized ||
          query.includes(normalized);
      });
    },

    // =====================================
    // CHAT HISTORY
    // =====================================

    getHistory: function () {
      return this.history.slice();
    },

    clearHistory: function () {
      this.history = [];
    },

    // =====================================
    // FUTURE INTEGRATIONS
    // =====================================

    integrations: {

      products: true,

      orderTracking: false,

      firebase: false,

      sellerDashboard: false,

      customerAccounts: false,

      notifications: false,

      externalAI: false

    }

  };

  window.ABS_ASSISTANT = ABS_ASSISTANT;

  console.log("ABS Assistant initialized.");

})(window);