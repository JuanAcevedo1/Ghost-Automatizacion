

// Agrega aquí la lógica de recordatorios

const cron = require('node-cron');
const fs = require('fs');

function iniciarRecordatorios(client) {
  // Corre todos los días a las 5pm
  cron.schedule('0 17 * * *', async () => {
    try {
      const citas = JSON.parse(fs.readFileSync('./data/citas.json'));
      const manana = new Date();
      manana.setDate(manana.getDate() + 1);
      const fechaManana = manana.toISOString().split('T')[0];

      for (const cita of citas) {
        if (cita.fecha === fechaManana && !cita.recordatorioEnviado) {
          await client.sendMessage(cita.numero,
            `Hola *${cita.nombre}* 👋
Le recordamos su cita mañana *${cita.horaFormateada}*

¿Confirma su asistencia?
1️⃣ Sí, confirmo
2️⃣ Necesito reprogramar`
          );
          cita.recordatorioEnviado = true;
        }
      }
      fs.writeFileSync('./data/citas.json', JSON.stringify(citas, null, 2));
    } catch (e) {
      console.log('Error recordatorios:', e.message);
    }
  });
  console.log('Recordatorios automáticos activados');
}

module.exports = { iniciarRecordatorios };