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
    console.log('📩 Received message:', userText);

    try {
        const response = await axios.post('http://localhost:5000/chat', {
            message: userText
        });

        const reply = response.data.reply;
        console.log('📤 Sending reply:', reply);

        await message.reply(reply);
    } catch (err) {
        console.error('❌ Error talking to Python server:', err.message);
        await message.reply("⚠️ Error: Python bot is not responding.");
    }
});

client.initialize();

