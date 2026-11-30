const crypto = require('node:crypto');

/**
 * Format nomor telepon ke format WhatsApp (@c.us)
 */
function formatWaNumber(number) {
    let cleaned = String(number).replace(/[^0-9]/g, '');

    if (cleaned.startsWith('0')) {
        cleaned = '62' + cleaned.slice(1);
    }

    if (!cleaned.endsWith('@c.us')) {
        cleaned = cleaned + '@c.us';
    }

    return cleaned;
}

/**
 * Verifikasi header "Authorization: Bearer <token>" secara constant-time
 */
function verifyBearerToken(authHeader, expectedToken) {
    if (!expectedToken || typeof authHeader !== 'string') {
        return false;
    }

    const prefix = 'Bearer ';
    if (!authHeader.startsWith(prefix)) {
        return false;
    }

    const provided = Buffer.from(authHeader.slice(prefix.length), 'utf8');
    const expected = Buffer.from(expectedToken, 'utf8');

    if (provided.length !== expected.length) {
        return false;
    }

    return crypto.timingSafeEqual(provided, expected);
}

/**
 * Hitung delay reconnect exponential backoff (ms)
 */
function nextBackoffMs(attempt, baseMs = 5000, maxMs = 60000) {
    const safeAttempt = Math.max(0, Number(attempt) || 0);
    return Math.min(maxMs, baseMs * Math.pow(2, safeAttempt));
}

module.exports = {
    formatWaNumber,
    verifyBearerToken,
    nextBackoffMs,
};
