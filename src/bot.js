// Agrega aquí la lógica del bot
//logica de respuesta rapida

const { obtenerFlujo, guardarEstado, obtenerEstado } = require('./flujos');

async function manejarMensaje(client, msg) {
  const numero = msg.from;
  const texto = msg.body.trim().toLowerCase();
  const estado = obtenerEstado(numero);

  // Si es un saludo inicial
  if (!estado || texto === 'hola' || texto === 'inicio') {
    guardarEstado(numero, 'menu');
    return msg.reply(obtenerFlujo('menu'));
  }

  // Navegar por opciones del menú
  if (estado === 'menu') {
    if (texto === '1' || texto.includes('cita')) {
      guardarEstado(numero, 'agendar_nombre');
      return msg.reply(obtenerFlujo('agendar_inicio'));
    }
    if (texto === '2' || texto.includes('precio')) {
      return msg.reply(obtenerFlujo('precios'));
    }
    if (texto === '3' || texto.includes('horario')) {
      return msg.reply(obtenerFlujo('horarios'));
    }
    if (texto === '4' || texto.includes('humano') || texto.includes('persona')) {
      guardarEstado(numero, null);
      return msg.reply(obtenerFlujo('transferir'));
    }
    return msg.reply(obtenerFlujo('no_entendido'));
  }

  // Flujo de agendamiento — paso 1: pedir nombre
  if (estado === 'agendar_nombre') {
    guardarEstado(numero, 'agendar_listo', { nombre: msg.body });
    return msg.reply(obtenerFlujo('agendar_link', { nombre: msg.body }));
  }
}

module.exports = { manejarMensaje };