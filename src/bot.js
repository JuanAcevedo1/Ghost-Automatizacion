// Agrega aquí la lógica del bot
//logica de respuesta rapida

const { obtenerFlujo, guardarEstado, obtenerEstado } = require('./flujos');

async function manejarMensaje(client, msg) {
  try {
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
      const nombre = msg.body.trim();
      if (!nombre) {
        return msg.reply('Por favor, ingresa un nombre válido.');
      }
      guardarEstado(numero, 'agendar_listo', { nombre });
      return msg.reply(obtenerFlujo('agendar_link', { nombre }));
    }
  } catch (error) {
    console.error('Error manejando mensaje:', error);
    return msg.reply('Lo siento, ocurrió un error. Intenta de nuevo.');
  }
}

module.exports = { manejarMensaje };