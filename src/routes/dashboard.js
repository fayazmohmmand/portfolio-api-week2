const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const { getDashboard } = require("../controllers/dashboardController");

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard stats returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 overview:
 *                   type: object
 *                   properties:
 *                     totalProjects: { type: integer }
 *                     totalSkills: { type: integer }
 *                     profileComplete: { type: boolean }
 *                 projects:
 *                   type: object
 *                 skills:
 *                   type: object
 *                 topTechnologies:
 *                   type: array
 */
router.get("/", authenticate, getDashboard);

module.exports = router;
