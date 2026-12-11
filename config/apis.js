const axios = require("axios");

const SOURCE = "https://github.com/kkeizzahB/RAW/raw/refs/heads/main/Apiurl/keithapi.json";

const apis = {
  KEITH_BASE: "",

  async init() {
    const { data } = await axios.get(SOURCE, { timeout: 10000 });
    const url =
      typeof data === "string" ? data.trim() :
      data.KEITH_BASE || data.url || data.api || data.apiurl || data.base ||
      Object.values(data).find(v => typeof v === "string" && v.startsWith("http"));

    if (!url) throw new Error("No API URL found in keithapi.json");

    apis.KEITH_BASE = url.replace(/\/+$/, "");
    console.log("[APIS] KEITH_BASE =", apis.KEITH_BASE);
  }
};

module.exports = apis;
