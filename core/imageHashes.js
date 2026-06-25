const fs = require('fs');
const path = require('path');
const imghash = require('imghash');

const BANNED_DIR = path.join(__dirname, '..', 'banned_images');

let bannedHashes = [];

function getAllImages(dir) {
    let results = [];
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const full = path.join(dir, file);
        const stat = fs.statSync(full);

        if (stat.isDirectory()) {
            results = results.concat(getAllImages(full));
        } else if (/\.(png|jpg|jpeg|webp)$/i.test(file)) {
            results.push(full);
        }
    }

    return results;
}

async function hashImage(filePath) {
    return await imghash.hash(filePath, 16);
}

async function loadBannedImages() {
    if (!fs.existsSync(BANNED_DIR)) return;

    const images = getAllImages(BANNED_DIR);

    for (const img of images) {
        try {
            bannedHashes.push(await hashImage(img));
        } catch {}
    }

    console.log(`Loaded ${bannedHashes.length} banned images`);
}

function hamming(a, b) {
    let d = 0;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) d++;
    }
    return d;
}

function isBanned(hash) {
    return bannedHashes.some(b => hamming(hash, b) < 5);
}

module.exports = {
    loadBannedImages,
    isBanned
};