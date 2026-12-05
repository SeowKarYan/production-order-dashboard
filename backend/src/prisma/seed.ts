import { db } from "./db";
import bcrypt from "bcrypt"

async function main() {
  const user = await db.orm.public.users.create({
    email: "test@gmail.com",
    username: "Testing Account",
    password: bcrypt.hashSync("123456", 10)
  });

  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});