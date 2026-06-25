const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Collection } = require('discord.js');

require('dotenv').config();

const { config, saveConfig } = require('./core/config');
const { loadBannedImages } = require('./core/imageHashes');

const messageHandler = require('./handlers/messageCreate');
const interactionHandler = require('./handlers/interactionCreate');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();
client.config = config;
client.saveConfig = saveConfig;

const commandFiles = fs.readdirSync('./commands').filter(f => f.endsWith('.js'));

for (const file of commandFiles) {
    const cmd = require(`./commands/${file}`);
    client.commands.set(cmd.data.name, cmd);
}

client.once('ready', async () => {
    console.log(`Logged in as ${client.user.tag}`);
    await loadBannedImages();
});

client.on('messageCreate', (msg) => messageHandler(msg, config));
client.on('interactionCreate', (i) => interactionHandler(i, client));

client.login(process.env.BOT_TOKEN);