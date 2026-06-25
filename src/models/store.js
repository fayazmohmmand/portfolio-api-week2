/**
 * In-memory data store
 * Acts as a lightweight database substitute for Week 1 & 2
 * In production, replace with MongoDB/PostgreSQL
 */

const users = [];        // { id, name, email, password, createdAt }
const projects = [];     // { id, userId, title, description, techStack, category, githubUrl, liveUrl, status, createdAt, updatedAt }
const portfolios = [];   // { userId, personalInfo, about, contact, socialLinks, updatedAt }  — one per user
const skills = [];       // { id, userId, name, category, proficiency, createdAt, updatedAt }

const CATEGORIES = ["Web Development", "Mobile Development", "Graphic Design", "Data Analysis"];

module.exports = { users, projects, portfolios, skills, CATEGORIES };
