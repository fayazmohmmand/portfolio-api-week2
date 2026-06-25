require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { setupSwagger } = require("./src/utils/swagger");

const authRoutes      = require("./src/routes/auth");
const projectRoutes   = require("./src/routes/projects");
const portfolioRoutes = require("./src/routes/portfolio");
const skillRoutes     = require("./src/routes/skills");
const dashboardRoutes = require("./src/routes/dashboard");

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Swagger Docs ─────────────────────────────────────────────────────────────
setupSwagger(app);

// ── Root ─────────────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio Management API v2.0 🚀",
    docs: "http://localhost:3000/api-docs",
    endpoints: {
      auth:      [
        "POST /api/auth/register",
        "POST /api/auth/login",
        "GET  /api/auth/me",
      ],
      portfolio: [
        "GET /api/portfolio",
        "PUT /api/portfolio/personal-info",
        "PUT /api/portfolio/about",
        "PUT /api/portfolio/contact",
        "PUT /api/portfolio/social-links",
      ],
      projects:  [
        "GET    /api/projects",
        "GET    /api/projects/search?name=&tech=&category=",
        "GET    /api/projects/:id",
        "POST   /api/projects",
        "PUT    /api/projects/:id",
        "DELETE /api/projects/:id",
      ],
      skills:    [
        "GET    /api/skills",
        "POST   /api/skills",
        "PUT    /api/skills/:id",
        "DELETE /api/skills/:id",
      ],
      dashboard: ["GET /api/dashboard"],
    },
  });
});

// ── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/auth",      authRoutes);
app.use("/api/portfolio", portfolioRoutes);
app.use("/api/projects",  projectRoutes);
app.use("/api/skills",    skillRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} not found.` });
});

// ── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Internal server error." });
});

// ── Start ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  Portfolio API v2.0 running on http://localhost:${PORT}`);
  console.log(`📋  Swagger docs → http://localhost:${PORT}/api-docs`);
  console.log(`📦  Postman spec → http://localhost:${PORT}/api-docs.json\n`);
});

module.exports = app;
