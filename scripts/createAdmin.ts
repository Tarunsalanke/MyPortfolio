import "dotenv/config";
import bcrypt from "bcrypt";
import { db } from "./server/db";  // adjust path if needed
import { users } from "./shared/schema";

async function main() {
  const email = "tarunsalanke@gmail.com";
  const username = "admin";
  const password = "Tarun@123";

  const hashedPassword = await bcrypt.hash(password, 10);

  await db.insert(users).values({
    email,
    username,
    password: hashedPassword,
    isAdmin: true,
  });

  console.log("✅ Admin user created:", email);
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Error creating admin:", err);
  process.exit(1);
});
