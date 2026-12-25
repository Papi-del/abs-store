
window.ABS_CONFIG = {
  appName: "ABS",

  countries: [
    {
      name: "Niger",
      code: "NE",
      currency: "XOF",
      symbol: "FCFA",
      phoneCode: "+227",
      languages: ["fr", "en"],
      defaultLanguage: "fr"
    },
    {
      name: "Nigeria",
      code: "NG",
      currency: "NGN",
      symbol: "₦",
      phoneCode: "+234",
      languages: ["en"],
      defaultLanguage: "en"
    },
    {
      name: "South Africa",
      code: "ZA",
      currency: "ZAR",
      symbol: "R",
      phoneCode: "+27",
      languages: ["en"],
      defaultLanguage: "en"
    },
    {
      name: "The Gambia",
      code: "GM",
      currency: "GMD",
      symbol: "D",
      phoneCode: "+220",
      languages: ["en"],
      defaultLanguage: "en"
    },
    {
      name: "Guinea",
      code: "GN",
      currency: "GNF",
      symbol: "FG",
      phoneCode: "+224",
      languages: ["fr"],
      defaultLanguage: "fr"
    },
    {
      name: "Morocco",
      code: "MA",
      currency: "MAD",
      symbol: "DH",
      phoneCode: "+212",
      languages: ["ar", "fr"],
      defaultLanguage: "ar"
    },
    {
      name: "Ethiopia",
      code: "ET",
      currency: "ETB",
      symbol: "Br",
      phoneCode: "+251",
      languages: ["am", "en"],
      defaultLanguage: "am"
    },
    {
      name: "Tanzania",
      code: "TZ",
      currency: "TZS",
      symbol: "TSh",
      phoneCode: "+255",
      languages: ["sw", "en"],
      defaultLanguage: "sw"
    },
    {
      name: "Uganda",
      code: "UG",
      currency: "UGX",
      symbol: "USh",
      phoneCode: "+256",
      languages: ["en", "sw"],
      defaultLanguage: "en"
    },
    {
      name: "Ghana",
      code: "GH",
      currency: "GHS",
      symbol: "GH₵",
      phoneCode: "+233",
      languages: ["en"],
      defaultLanguage: "en"
    },
    {
      name: "Sierra Leone",
      code: "SL",
      currency: "SLE",
      symbol: "Le",
      phoneCode: "+232",
      languages: ["en"],
      defaultLanguage: "en"
    },
    {
      name: "Malawi",
      code: "MW",
      currency: "MWK",
      symbol: "MK",
      phoneCode: "+265",
      languages: ["en", "ny"],
      defaultLanguage: "en"
    },
    {
      name: "Senegal",
      code: "SN",
      currency: "XOF",
      symbol: "FCFA",
      phoneCode: "+221",
      languages: ["fr"],
      defaultLanguage: "fr"
    },
    {
      name: "Côte d'Ivoire",
      code: "CI",
      currency: "XOF",
      symbol: "FCFA",
      phoneCode: "+225",
      languages: ["fr"],
      defaultLanguage: "fr"
    },
    {
      name: "Kenya",
      code: "KE",
      currency: "KES",
      symbol: "KSh",
      phoneCode: "+254",
      languages: ["en", "sw"],
      defaultLanguage: "en"
    }
  ],

  supportedLanguages: [
    "en",
    "fr",
    "ar",
    "am",
    "sw",
    "ny"
  ],

  regionLabels: { NE: "Région", NG: "État", ZA: "Province", GM: "Division", GN: "Région", MA: "Région", ET: "Région", TZ: "Région", UG: "Région", GH: "Région", SL: "District", MW: "District", SN: "Région", CI: "District", KE: "Comté" },

  regions: {
    NE: ["Niamey", "Agadez", "Diffa", "Dosso", "Maradi", "Tahoua", "Tillabéri", "Zinder"],
    NG: ["Abuja (FCT)", "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"],
    ZA: ["Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo", "Mpumalanga", "North West", "Northern Cape", "Western Cape"],
    GM: ["Banjul", "Kanifing", "Brikama", "Mansakonko", "Kerewan", "Kuntaur", "Janjanbureh", "Basse"],
    GN: ["Conakry", "Boké", "Faranah", "Kankan", "Kindia", "Labé", "Mamou", "N'Zérékoré"],
    MA: ["Tanger-Tétouan-Al Hoceïma", "L'Oriental", "Fès-Meknès", "Rabat-Salé-Kénitra", "Béni Mellal-Khénifra", "Casablanca-Settat", "Marrakech-Safi", "Drâa-Tafilalet", "Souss-Massa", "Guelmim-Oued Noun", "Laâyoune-Sakia El Hamra", "Dakhla-Oued Ed-Dahab"],
    ET: ["Addis Ababa", "Afar", "Amhara", "Benishangul-Gumuz", "Central Ethiopia", "Dire Dawa", "Gambela", "Harari", "Oromia", "Sidama", "Somali", "South Ethiopia", "South West Ethiopia", "Tigray"],
    TZ: ["Arusha", "Dar es Salaam", "Dodoma", "Geita", "Iringa", "Kagera", "Katavi", "Kigoma", "Kilimanjaro", "Lindi", "Manyara", "Mara", "Mbeya", "Morogoro", "Mtwara", "Mwanza", "Njombe", "Pwani", "Rukwa", "Ruvuma", "Shinyanga", "Simiyu", "Singida", "Songwe", "Tabora", "Tanga", "Mjini Magharibi (Zanzibar)", "Kaskazini Unguja (Zanzibar)", "Kusini Unguja (Zanzibar)", "Kaskazini Pemba (Zanzibar)", "Kusini Pemba (Zanzibar)"],
    UG: ["Kampala", "Central Region", "Eastern Region", "Northern Region", "Western Region"],
    GH: ["Greater Accra", "Ahafo", "Ashanti", "Bono", "Bono East", "Central", "Eastern", "North East", "Northern", "Oti", "Savannah", "Upper East", "Upper West", "Volta", "Western", "Western North"],
    SL: ["Western Area Urban", "Western Area Rural", "Bo", "Bombali", "Bonthe", "Falaba", "Kailahun", "Kambia", "Karene", "Kenema", "Koinadugu", "Kono", "Moyamba", "Port Loko", "Pujehun", "Tonkolili"],
    MW: ["Balaka", "Blantyre", "Chikwawa", "Chiradzulu", "Chitipa", "Dedza", "Dowa", "Karonga", "Kasungu", "Likoma", "Lilongwe", "Machinga", "Mangochi", "Mchinji", "Mulanje", "Mwanza", "Mzimba", "Neno", "Nkhata Bay", "Nkhotakota", "Nsanje", "Ntcheu", "Ntchisi", "Phalombe", "Rumphi", "Salima", "Thyolo", "Zomba"],
    SN: ["Dakar", "Diourbel", "Fatick", "Kaffrine", "Kaolack", "Kédougou", "Kolda", "Louga", "Matam", "Saint-Louis", "Sédhiou", "Tambacounda", "Thiès", "Ziguinchor"],
    CI: ["Abidjan", "Yamoussoukro", "Bas-Sassandra", "Comoé", "Denguélé", "Gôh-Djiboua", "Lacs", "Lagunes", "Montagnes", "Sassandra-Marahoué", "Savanes", "Vallée du Bandama", "Woroba", "Zanzan"],
    KE: ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Kiambu", "Machakos", "Kajiado", "Uasin Gishu", "Kilifi", "Baringo", "Bomet", "Bungoma", "Busia", "Elgeyo-Marakwet", "Embu", "Garissa", "Homa Bay", "Isiolo", "Kakamega", "Kericho", "Kirinyaga", "Kisii", "Kitui", "Kwale", "Laikipia", "Lamu", "Makueni", "Mandera", "Marsabit", "Meru", "Migori", "Murang'a", "Nandi", "Narok", "Nyamira", "Nyandarua", "Nyeri", "Samburu", "Siaya", "Taita-Taveta", "Tana River", "Tharaka-Nithi", "Trans Nzoia", "Turkana", "Vihiga", "Wajir", "West Pokot"]
  }
};
