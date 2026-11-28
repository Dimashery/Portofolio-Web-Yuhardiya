import bcrypt from "bcryptjs";

const email = process.env.ADMIN_EMAIL;
const b64 = process.env.ADMIN_PASSWORD_HASH_B64;

console.log("\n--- Pemeriksaan .env.local ---");
console.log(
  "ADMIN_EMAIL             :",
  email ? `"${email}" (${email.length} karakter)` : "TIDAK TERBACA",
);
console.log(
  "ADMIN_PASSWORD_HASH_B64 :",
  b64 ? `terbaca (${b64.length} karakter)` : "TIDAK TERBACA",
);
console.log(
  "SESSION_SECRET          :",
  process.env.SESSION_SECRET
    ? `terbaca (${process.env.SESSION_SECRET.length} karakter, harus 64)`
    : "TIDAK TERBACA",
);

if (!b64) process.exit(1);

const hash = Buffer.from(b64, "base64").toString("utf8");
console.log("\n--- Pemeriksaan hash ---");
console.log("Panjang hash :", hash.length, "(harus 60)");
console.log("Awalan hash  :", hash.slice(0, 4), '(harus "$2b$" atau "$2a$")');

const typed = prompt("\nKetik password admin: ") ?? "";
console.log("\nPassword cocok dengan hash?", bcrypt.compareSync(typed, hash) ? "YA ✅" : "TIDAK ❌");