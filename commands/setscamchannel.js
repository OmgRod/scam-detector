const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('setscamchannel')
        .setDescription('Set the scam detection channel for this server')
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

    async execute(interaction, config, saveConfig) {
        const guildId = interaction.guild.id;

        config[guildId] = interaction.channel.id;
        saveConfig();

        await interaction.reply({
            content: `Scam detection channel set to <#${interaction.channel.id}>`,
            ephemeral: true
        });
    }
};