module.exports = async (interaction, client) => {
    if (!interaction.isChatInputCommand()) return;

    const command = client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction, client.config, client.saveConfig);
    } catch (err) {
        console.log(err);
        await interaction.reply({
            content: "Command failed",
            ephemeral: true
        }).catch(() => {});
    }
};