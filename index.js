
require('dotenv').config();
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { manejarMensaje } = require('./src/bot');
const { iniciarRecordatorios } = require('./src/recordatorios');

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--no-first-run',
      '--single-process'
    ]
  }
});

client.on('qr', (qr) => {
  console.log('Escanea este QR con WhatsApp del consultorio:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('Bot activo y listo para recibir mensajes');
  iniciarRecordatorios(client);
});

client.on('message', async (msg) => {
  if (msg.isGroupMsg) return;
  await manejarMensaje(client, msg);
});

client.initialize();


