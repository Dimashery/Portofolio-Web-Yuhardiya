const MAX_ATTEMPS = 5;
const WINDOW_MS = 15 * 60 * 1000; //15 menit


const attempts = new Map<string, { count: number; resetAt: number}>();

export function checkRateLimit (key: string) {
    const now = Date.now();
    const entry = attempts.get(key);

    if (!entry || entry.resetAt < now) {
        attempts.set(key, {count: 1, resetAt: now + WINDOW_MS});
        return { ok: true as const };
    }

    if (entry.count >= MAX_ATTEMPS) {
        return {ok: false as const, retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000) };
    }

    entry.count += 1;
    return {ok: true as const};
}

export function resetRateLimit(key: string) {
    attempts.delete(key);
}