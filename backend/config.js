/* Reglas de negocio del servidor.
   Deben coincidir con las del frontend (script.js). El servidor
   SIEMPRE recalcula los totales con estos valores: nunca confía
   en los montos que manda el navegador. */

const ENVIOS = {
  lima:   { nombre: "Lima Metropolitana y Callao", precio: 12.90, dias: "24 a 48 horas" },
  costa:  { nombre: "Costa (provincias)",          precio: 18.90, dias: "2 a 4 días hábiles" },
  sierra: { nombre: "Sierra",                      precio: 24.90, dias: "3 a 6 días hábiles" },
  selva:  { nombre: "Selva",                       precio: 29.90, dias: "4 a 7 días hábiles" }
};

const ZONA_POR_DEPARTAMENTO = {
  "Lima": "lima", "Callao": "lima",
  "Áncash": "costa", "Arequipa": "costa", "Ica": "costa", "La Libertad": "costa",
  "Lambayeque": "costa", "Moquegua": "costa", "Piura": "costa", "Tacna": "costa", "Tumbes": "costa",
  "Apurímac": "sierra", "Ayacucho": "sierra", "Cajamarca": "sierra", "Cusco": "sierra",
  "Huancavelica": "sierra", "Huánuco": "sierra", "Junín": "sierra", "Pasco": "sierra", "Puno": "sierra",
  "Amazonas": "selva", "Loreto": "selva", "Madre de Dios": "selva", "San Martín": "selva", "Ucayali": "selva"
};

const ENVIO_GRATIS_DESDE = 150;

module.exports = { ENVIOS, ZONA_POR_DEPARTAMENTO, ENVIO_GRATIS_DESDE };
