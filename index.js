const qrcode = require('qrcode-terminal');
const { Client } = require('whatsapp-web.js');
const axios = require('axios');

const client = new Client();

client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('✅ WhatsApp bot is ready!');
});

client.on('message', async message => {
    const userText = message.body;

    try {
        const response = await axios.post('http://localhost:5000/chat', {
            message: userText
        });
        const reply = response.data.reply;
        await message.reply(reply);
    } catch (err) {
        console.error('Error sending message to Python backend:', err.message);
        await message.reply("⚠️ Error: Bot backend not available.");
    }
});

client.initialize();
