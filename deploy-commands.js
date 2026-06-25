const { REST, Routes } = require('discord.js');
require('dotenv').config();

const commands = [
    {
        name: 'setscamchannel',
        description: 'Set scam detection channel',
        default_member_permissions: '0' // we control perms in code too
    }
];

const rest = new REST({ version: '10' }).setToken(process.env.BOT_TOKEN);

(async () => {
    try {
        console.log('Registering commands...');

        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );

        console.log('Done.');
    } catch (err) {
        console.error(err);
    }
})();