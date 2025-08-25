"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
var bcrypt_1 = require("bcrypt");
var db_1 = require("../server/db"); // adjust if your db file path differs
var schema_1 = require("../shared/schema");
var email = "tarunsalanke@gmail.com";
var username = "admin";
var password = "Tarun@123";
var hashedPassword = await bcrypt_1.default.hash(password, 10);
await db_1.db.insert(schema_1.users).values({
    email: email,
    username: username,
    password: hashedPassword,
    isAdmin: true,
});
console.log("✅ Admin user created:", email);
process.exit(0);
