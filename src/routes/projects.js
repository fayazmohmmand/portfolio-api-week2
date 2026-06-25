const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const {
  getProjects,
  getProjectById,
  addProject,
  updateProject,
  deleteProject,
  searchProjects,
} = require("../controllers/projectController");

router.use(authenticate);

/**
 * @swagger
 * /api/projects/search:
 *   get:
 *     summary: Search projects by name, tech, or category
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: name
 *         schema: { type: string }
 *       - in: query
 *         name: tech
 *         schema: { type: string }
 *       - in: query
 *         name: category
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Filtered list of projects
 */
router.get("/search", searchProjects);

/**
 * @swagger
 * /api/projects:
 *   get:
 *     summary: Get all projects
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of projects
 */
router.get("/", getProjects);

/**
 * @swagger
 * /api/projects/{id}:
 *   get:
 *     summary: Get a single project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Project data
 */
router.get("/:id", getProjectById);

/**
 * @swagger
 * /api/projects:
 *   post:
 *     summary: Add a new project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, description]
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               techStack:
 *                 type: array
 *                 items: { type: string }
 *               category:
 *                 type: string
 *                 enum: [Web Development, Mobile Development, Graphic Design, Data Analysis]
 *               githubUrl: { type: string }
 *               liveUrl: { type: string }
 *               status:
 *                 type: string
 *                 enum: [completed, in-progress, planned]
 *     responses:
 *       201:
 *         description: Project created
 */
router.post("/", addProject);

/**
 * @swagger
 * /api/projects/{id}:
 *   put:
 *     summary: Edit a project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Project updated
 */
router.put("/:id", updateProject);

/**
 * @swagger
 * /api/projects/{id}:
 *   delete:
 *     summary: Delete a project
 *     tags: [Projects]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Project deleted
 */
router.delete("/:id", deleteProject);

module.exports = router;
