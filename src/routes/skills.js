const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const { getSkills, addSkill, updateSkill, deleteSkill } = require("../controllers/skillController");

router.use(authenticate);

/**
 * @swagger
 * /api/skills:
 *   get:
 *     summary: Get all skills
 *     tags: [Skills]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of skills returned
 */
router.get("/", getSkills);

/**
 * @swagger
 * /api/skills:
 *   post:
 *     summary: Add a new skill
 *     tags: [Skills]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name: { type: string, example: "Node.js" }
 *               category: { type: string, example: "Backend" }
 *               proficiency:
 *                 type: string
 *                 enum: [beginner, intermediate, advanced, expert]
 *     responses:
 *       201:
 *         description: Skill added
 */
router.post("/", addSkill);

/**
 * @swagger
 * /api/skills/{id}:
 *   put:
 *     summary: Update a skill
 *     tags: [Skills]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Skill updated
 */
router.put("/:id", updateSkill);

/**
 * @swagger
 * /api/skills/{id}:
 *   delete:
 *     summary: Delete a skill
 *     tags: [Skills]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Skill deleted
 */
router.delete("/:id", deleteSkill);

module.exports = router;
