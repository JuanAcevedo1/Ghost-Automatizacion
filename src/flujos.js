
// Agrega aquí la lógica de flujos

const fs = require('fs');
const path = require('path');

const estadosFile = path.join(__dirname, '..', 'data', 'estados.json');

// Cargar estados desde archivo
let estados = {};
try {
  if (fs.existsSync(estadosFile)) {
    estados = JSON.parse(fs.readFileSync(estadosFile, 'utf8'));
  }
} catch (e) {
  console.log('Error cargando estados:', e.message);
}

const nombre = process.env.CONSULTORIO_NOMBRE;
const direccion = process.env.CONSULTORIO_DIRECCION;
const calendly = process.env.CALENDLY_LINK;
const doctor = process.env.NUMERO_DOCTOR;

const flujos = {
  menu: `Hola, bienvenido a *${nombre}* 👋
Estoy aquí para ayudarle de inmediato.

Seleccione una opción:
1️⃣ Agendar una cita
2️⃣ Consultar precios
3️⃣ Horarios y dirección
4️⃣ Hablar con alguien`,

  agendar_inicio: `Para agendar su cita, ¿cuál es su nombre completo?`,

  agendar_link: (datos) =>
    `Gracias *${datos.nombre}* 😊
Aquí puede escoger su fecha y hora disponible:

🔗 ${calendly}

Una vez confirme, le llega un recordatorio automático el día anterior.`,

  precios: `Nuestros servicios:

🦷 Consulta general: $60.000
🦷 Limpieza dental: $120.000
🦷 Blanqueamiento: $350.000
🦷 Ortodoncia: desde $1.800.000

¿Desea agendar? Escriba *1*`,

  horarios: `📍 *Dirección:* ${direccion}

⏰ *Horarios:*
Lunes a Viernes: 8am – 6pm
Sábados: 8am – 1pm

¿Desea agendar una cita? Escriba *1*`,

  transferir: `Con gusto le comunico.
Un momento por favor... 🙏

Le va a contactar directamente: wa.me/${doctor}`,

  no_entendido: `No entendí su mensaje 😅
Por favor escoja una opción:

1️⃣ Agendar cita
2️⃣ Precios
3️⃣ Horarios
4️⃣ Hablar con alguien`
};

function obtenerFlujo(clave, datos = {}) {
  const f = flujos[clave];
  return typeof f === 'function' ? f(datos) : f;
}

function guardarEstado(numero, estado, datos = {}) {
  estados[numero] = { estado, datos };
  try {
    fs.writeFileSync(estadosFile, JSON.stringify(estados, null, 2));
  } catch (e) {
    console.log('Error guardando estados:', e.message);
  }
}

function obtenerEstado(numero) {
  return estados[numero]?.estado || null;
}

module.exports = { obtenerFlujo, guardarEstado, obtenerEstado };