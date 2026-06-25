const axios = require('axios');
const fs = require('fs');
const path = require('path');
const imghash = require('imghash');

const userEvents = new Map();

function addEvent(userId, channelId) {
    const now = Date.now();

    if (!userEvents.has(userId)) {
        userEvents.set(userId, []);
    }

    const arr = userEvents.get(userId);

    arr.push({ channelId, time: now });

    const filtered = arr.filter(e => now - e.time < 15 * 60 * 1000);

    userEvents.set(userId, filtered);

    return filtered;
}

function channelSpread(events) {
    const set = new Set(events.map(e => e.channelId));
    return set.size;
}

function isFirstMessage(userId, globalSeen) {
    return !globalSeen.has(userId);
}

async function hashFromUrl(url) {
    const res = await axios.get(url, { responseType: 'arraybuffer' });

    const tempPath = path.join(__dirname, '..', 'temp.png');
    fs.writeFileSync(tempPath, res.data);

    const hash = await imghash.hash(tempPath, 16);

    fs.unlinkSync(tempPath);

    return hash;
}

module.exports = {
    userEvents,
    addEvent,
    channelSpread,
    isFirstMessage,
    hashFromUrl
};