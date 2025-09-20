const AppConstants = {
  // change whatever needs...
  ENVIROMENT : "ENV_DEVELOPMENT",

  ENV_PRODUCTION: "ENV_PRODUCTION",
  ENV_STAGING: "ENV_STAGING",
  ENV_DEVELOPMENT: "ENV_DEVELOPMENT",

  GetUrl() {
    switch (this.ENVIROMENT) {
      case this.ENV_PRODUCTION:
        return "https://server.panigirizo.com";
      case this.ENV_STAGING:
        return "https://server-beta.panigirizo.com";
      default:
        return "/api";
    }
  },

  ReturnUrl() {
    return window.location.origin;         // ←  η οποία «ξέρει» αυτόματα το origin (πρωτόκολλο + domain + προαιρετικό port) της σελίδας που τρέχει το script.
  },

  // Festivals
  GetFestivals() {
    return this.GetUrl() + "/festivals"; // Use "this" for method calls
  }
}

export { AppConstants };