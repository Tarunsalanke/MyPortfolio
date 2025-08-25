"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertAiConfigSchema = exports.insertContactMessageSchema = exports.insertAchievementSchema = exports.insertProjectSchema = exports.insertSkillSchema = exports.insertSocialsSchema = exports.insertIntroductionSchema = exports.insertUserSchema = exports.aiConfig = exports.contactMessages = exports.achievements = exports.projects = exports.skills = exports.socials = exports.introduction = exports.users = void 0;
var pg_core_1 = require("drizzle-orm/pg-core");
var drizzle_zod_1 = require("drizzle-zod");
exports.users = (0, pg_core_1.pgTable)("users", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    username: (0, pg_core_1.text)("username").notNull().unique(),
    password: (0, pg_core_1.text)("password").notNull(),
    email: (0, pg_core_1.text)("email").notNull().unique(),
    isAdmin: (0, pg_core_1.boolean)("is_admin").default(false),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.introduction = (0, pg_core_1.pgTable)("introduction", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    name: (0, pg_core_1.text)("name").notNull(),
    role: (0, pg_core_1.text)("role").notNull(),
    specialty: (0, pg_core_1.text)("specialty"),
    bio: (0, pg_core_1.text)("bio").notNull(),
    detailedBio: (0, pg_core_1.text)("detailed_bio"),
    profileImageUrl: (0, pg_core_1.text)("profile_image_url"),
    email: (0, pg_core_1.text)("email"),
    phone: (0, pg_core_1.text)("phone"),
    location: (0, pg_core_1.text)("location"),
    updatedAt: (0, pg_core_1.timestamp)("updated_at").defaultNow(),
});
exports.socials = (0, pg_core_1.pgTable)("socials", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    github: (0, pg_core_1.text)("github"),
    linkedin: (0, pg_core_1.text)("linkedin"),
    twitter: (0, pg_core_1.text)("twitter"),
    instagram: (0, pg_core_1.text)("instagram"),
    updatedAt: (0, pg_core_1.timestamp)("updated_at").defaultNow(),
});
exports.skills = (0, pg_core_1.pgTable)("skills", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    name: (0, pg_core_1.text)("name").notNull(),
    category: (0, pg_core_1.text)("category").notNull(), // frontend, backend, tools
    iconUrl: (0, pg_core_1.text)("icon_url"),
    proficiency: (0, pg_core_1.integer)("proficiency").default(80), // 1-100
    order: (0, pg_core_1.integer)("order").default(0),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.projects = (0, pg_core_1.pgTable)("projects", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    title: (0, pg_core_1.text)("title").notNull(),
    description: (0, pg_core_1.text)("description").notNull(),
    imageUrl: (0, pg_core_1.text)("image_url"),
    technologies: (0, pg_core_1.jsonb)("technologies").$type().default([]),
    githubUrl: (0, pg_core_1.text)("github_url"),
    liveUrl: (0, pg_core_1.text)("live_url"),
    featured: (0, pg_core_1.boolean)("featured").default(false),
    order: (0, pg_core_1.integer)("order").default(0),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.achievements = (0, pg_core_1.pgTable)("achievements", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    title: (0, pg_core_1.text)("title").notNull(),
    issuer: (0, pg_core_1.text)("issuer").notNull(),
    date: (0, pg_core_1.text)("date").notNull(),
    certificateUrl: (0, pg_core_1.text)("certificate_url"),
    description: (0, pg_core_1.text)("description"),
    iconType: (0, pg_core_1.text)("icon_type").default("trophy"), // trophy, certificate, award, medal, etc.
    order: (0, pg_core_1.integer)("order").default(0),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.contactMessages = (0, pg_core_1.pgTable)("contact_messages", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    name: (0, pg_core_1.text)("name").notNull(),
    email: (0, pg_core_1.text)("email").notNull(),
    subject: (0, pg_core_1.text)("subject").notNull(),
    message: (0, pg_core_1.text)("message").notNull(),
    isRead: (0, pg_core_1.boolean)("is_read").default(false),
    createdAt: (0, pg_core_1.timestamp)("created_at").defaultNow(),
});
exports.aiConfig = (0, pg_core_1.pgTable)("ai_config", {
    id: (0, pg_core_1.serial)("id").primaryKey(),
    systemPrompt: (0, pg_core_1.text)("system_prompt").default("You are a helpful AI assistant that provides feedback on portfolios and career advice."),
    apiKey: (0, pg_core_1.text)("api_key"),
    enabled: (0, pg_core_1.boolean)("enabled").default(true),
    updatedAt: (0, pg_core_1.timestamp)("updated_at").defaultNow(),
});
// Insert schemas
exports.insertUserSchema = (0, drizzle_zod_1.createInsertSchema)(exports.users).pick({
    username: true,
    password: true,
    email: true,
});
exports.insertIntroductionSchema = (0, drizzle_zod_1.createInsertSchema)(exports.introduction).omit({
    id: true,
    updatedAt: true,
});
exports.insertSocialsSchema = (0, drizzle_zod_1.createInsertSchema)(exports.socials).omit({
    id: true,
    updatedAt: true,
});
exports.insertSkillSchema = (0, drizzle_zod_1.createInsertSchema)(exports.skills).omit({
    id: true,
    createdAt: true,
});
exports.insertProjectSchema = (0, drizzle_zod_1.createInsertSchema)(exports.projects).omit({
    id: true,
    createdAt: true,
});
exports.insertAchievementSchema = (0, drizzle_zod_1.createInsertSchema)(exports.achievements).omit({
    id: true,
    createdAt: true,
});
exports.insertContactMessageSchema = (0, drizzle_zod_1.createInsertSchema)(exports.contactMessages).omit({
    id: true,
    isRead: true,
    createdAt: true,
});
exports.insertAiConfigSchema = (0, drizzle_zod_1.createInsertSchema)(exports.aiConfig).omit({
    id: true,
    updatedAt: true,
});
