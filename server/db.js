"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = exports.pool = void 0;
// Load env vars (DATABASE_URL, etc.) before anything else reads them.
require("dotenv/config");
var ws_1 = require("ws");
var serverless_1 = require("@neondatabase/serverless");
var neon_serverless_1 = require("drizzle-orm/neon-serverless");
var schema = require("@shared/schema");
// Tell Neon how to create WebSocket connections in Node.
serverless_1.neonConfig.webSocketConstructor = ws_1.default;
// Read + validate connection string.
var connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
}
// Create PG pool. (Adjust max if you like; Neon free tiers often small.)
exports.pool = new serverless_1.Pool({
    connectionString: connectionString,
    // max: 5, // uncomment to limit concurrent connections
});
// Create Drizzle client bound to schema.
exports.db = (0, neon_serverless_1.drizzle)({
    client: exports.pool,
    schema: schema,
    // Optional: verbose logs in dev
    logger: process.env.NODE_ENV === "development",
});
