import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "admin_session";
export const SESSION_HOURS = 8;


function getKey() {
    const secret = process.env.SESSION_SECRET;
    if (!secret || secret.length < 32) {
        throw new Error("SESSION_SECRET belum diatur atau kurang dari 32 karakter.")
    }
    return new TextEncoder().encode(secret);
}

export async function createSessionToken(email:string) {
    return new SignJWT({email, role: "admin"})
        .setProtectedHeader({alg: "HS256"})
        .setIssuedAt()
        .setExpirationTime(`${SESSION_HOURS}h`)
        .sign(getKey())
}

export async function readSessionToken(token:string | undefined) {
    if (!token) return null;

    try {
        const {payload} = await jwtVerify(token, getKey(), {
            algorithms: ["HS256"],
        });
        if (payload.role !== "admin" || typeof payload.email !== "string") {
            return null;
        }
        return {email: payload.email};
    } catch {
        // token palsu, rusak, atau kadaluarsa
        return null;
    }
}