const express = require("express");
const router = express.Router();
const { authenticate } = require("../middleware/auth");
const {
  getPortfolio,
  updatePersonalInfo,
  updateAbout,
  updateContact,
  updateSocialLinks,
} = require("../controllers/portfolioController");

router.use(authenticate);

/**
 * @swagger
 * /api/portfolio:
 *   get:
 *     summary: Get full portfolio info
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Portfolio data returned
 */
router.get("/", getPortfolio);

/**
 * @swagger
 * /api/portfolio/personal-info:
 *   put:
 *     summary: Update personal information
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName: { type: string }
 *               title: { type: string }
 *               profileImage: { type: string }
 *               location: { type: string }
 *     responses:
 *       200:
 *         description: Personal info updated
 */
router.put("/personal-info", updatePersonalInfo);

/**
 * @swagger
 * /api/portfolio/about:
 *   put:
 *     summary: Update about section
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [summary]
 *             properties:
 *               summary: { type: string }
 *     responses:
 *       200:
 *         description: About section updated
 */
router.put("/about", updateAbout);

/**
 * @swagger
 * /api/portfolio/contact:
 *   put:
 *     summary: Update contact details
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email: { type: string }
 *               phone: { type: string }
 *               website: { type: string }
 *     responses:
 *       200:
 *         description: Contact details updated
 */
router.put("/contact", updateContact);

/**
 * @swagger
 * /api/portfolio/social-links:
 *   put:
 *     summary: Update social media links
 *     tags: [Portfolio]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               github: { type: string }
 *               linkedin: { type: string }
 *               twitter: { type: string }
 *               instagram: { type: string }
 *     responses:
 *       200:
 *         description: Social links updated
 */
router.put("/social-links", updateSocialLinks);

module.exports = router;
