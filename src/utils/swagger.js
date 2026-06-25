const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Portfolio Management API",
      version: "2.0.0",
      description:
        "A RESTful API for managing a developer portfolio — authentication, projects, skills, and dashboard statistics. Built with Node.js + Express.",
      contact: {
        name: "Fayaz Ahmad | FAK Security Labs",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token obtained from /api/auth/login",
        },
      },
    },
    tags: [
      { name: "Auth",      description: "User registration, login, and profile" },
      { name: "Portfolio", description: "Personal info, about, contact, social links" },
      { name: "Projects",  description: "Project CRUD and search" },
      { name: "Skills",    description: "Skills management" },
      { name: "Dashboard", description: "Statistics and overview" },
    ],
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "Portfolio API Docs",
    swaggerOptions: {
      persistAuthorization: true,
    },
  }));

  // Raw JSON spec — useful for importing into Postman
  app.get("/api-docs.json", (req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });
}

module.exports = { setupSwagger };
