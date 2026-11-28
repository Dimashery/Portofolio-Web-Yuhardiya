import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";

const password = process.argv[2];

if (!password) {
  console.error("Pemakaian: bun scripts/generate-credentials.ts 'password-anda'");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);

console.log(`ADMIN_PASSWORD_HASH_B64=${Buffer.from(hash).toString("base64")}`);
console.log(`SESSION_SECRET=${randomBytes(32).toString("hex")}`);