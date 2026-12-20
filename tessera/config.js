// Configurazione pagina tessera cliente Mountain and Bike.
// Incolla qui SOLO l'URL /exec della Web App Apps Script (lo stesso della cassa).
// Questo URL da solo non è un segreto: senza il token personale del cliente
// il server non restituisce nessun dato. NON scrivere mai qui MB_API_TOKEN
// né MB_CARD_SECRET: quei segreti restano solo in Apps Script / casse.
window.MB_CARD_CONFIG = {
  endpoint: 'https://script.google.com/macros/s/AKfycbyUqdeXJEDdpVrYZPhPReYDolVyW41fvSNm7reb36TvtuQbfMoE2uWo4ALMmkMd6CQ8/exec' // es. 'https://script.google.com/macros/s/AKfy.../exec'
};
