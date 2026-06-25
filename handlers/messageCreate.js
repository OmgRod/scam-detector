const { isBanned } = require('../core/imageHashes');
const risk = require('../core/riskEngine');
const fs = require('fs');

const seenUsers = new Set();

module.exports = async (message, config) => {
    if (!message.guild || message.author.bot) return;

    const userId = message.author.id;

    const firstMessage = !seenUsers.has(userId);
    seenUsers.add(userId);

    const events = risk.addEvent(userId, message.channel.id);

    const spread = risk.channelSpread(events);

    for (const attachment of message.attachments.values()) {
        if (!attachment.contentType?.startsWith('image/')) continue;

        try {
            const hash = await risk.hashFromUrl(attachment.url);

            if (isBanned(hash)) {
                if (firstMessage) {
                    return ban(message, "First message banned image");
                }

                if (spread >= 3) {
                    return ban(message, "Banned image spread across channels");
                }

                return;
            }

        } catch (err) {
            console.log("Image scan failed:", err);
        }
    }
};

async function ban(message, reason) {
    try {
        await message.reply("🚨 Scam image detected.").catch(() => {});

        await message.guild.members.ban(message.author.id, {
            reason
        });

    } catch (e) {
        console.log(e);
    }
}