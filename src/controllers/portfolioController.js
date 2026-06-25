const { portfolios } = require("../models/store");

/**
 * Helper: find or create a portfolio record for the logged-in user
 */
function findOrCreatePortfolio(userId) {
  let portfolio = portfolios.find((p) => p.userId === userId);
  if (!portfolio) {
    portfolio = {
      userId,
      personalInfo: { fullName: "", title: "", profileImage: "", location: "" },
      about: { summary: "" },
      contact: { email: "", phone: "", website: "" },
      socialLinks: { github: "", linkedin: "", twitter: "", instagram: "" },
      updatedAt: new Date().toISOString(),
    };
    portfolios.push(portfolio);
  }
  return portfolio;
}

/**
 * @route GET /api/portfolio
 * @desc  Get full portfolio info (personal info, about, contact, social links)
 */
function getPortfolio(req, res) {
  const portfolio = findOrCreatePortfolio(req.user.id);
  return res.status(200).json({ success: true, data: portfolio });
}

/**
 * @route PUT /api/portfolio/personal-info
 * @desc  Update personal information section
 */
function updatePersonalInfo(req, res) {
  const portfolio = findOrCreatePortfolio(req.user.id);
  const { fullName, title, profileImage, location } = req.body;

  portfolio.personalInfo = {
    fullName: fullName !== undefined ? fullName : portfolio.personalInfo.fullName,
    title: title !== undefined ? title : portfolio.personalInfo.title,
    profileImage: profileImage !== undefined ? profileImage : portfolio.personalInfo.profileImage,
    location: location !== undefined ? location : portfolio.personalInfo.location,
  };
  portfolio.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "Personal information updated successfully.",
    data: portfolio.personalInfo,
  });
}

/**
 * @route PUT /api/portfolio/about
 * @desc  Update About section
 */
function updateAbout(req, res) {
  const portfolio = findOrCreatePortfolio(req.user.id);
  const { summary } = req.body;

  if (summary === undefined) {
    return res.status(400).json({ success: false, message: "Summary field is required." });
  }

  portfolio.about = { summary: summary.trim() };
  portfolio.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "About section updated successfully.",
    data: portfolio.about,
  });
}

/**
 * @route PUT /api/portfolio/contact
 * @desc  Update contact details
 */
function updateContact(req, res) {
  const portfolio = findOrCreatePortfolio(req.user.id);
  const { email, phone, website } = req.body;

  portfolio.contact = {
    email: email !== undefined ? email : portfolio.contact.email,
    phone: phone !== undefined ? phone : portfolio.contact.phone,
    website: website !== undefined ? website : portfolio.contact.website,
  };
  portfolio.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "Contact details updated successfully.",
    data: portfolio.contact,
  });
}

/**
 * @route PUT /api/portfolio/social-links
 * @desc  Update social media links
 */
function updateSocialLinks(req, res) {
  const portfolio = findOrCreatePortfolio(req.user.id);
  const { github, linkedin, twitter, instagram } = req.body;

  portfolio.socialLinks = {
    github: github !== undefined ? github : portfolio.socialLinks.github,
    linkedin: linkedin !== undefined ? linkedin : portfolio.socialLinks.linkedin,
    twitter: twitter !== undefined ? twitter : portfolio.socialLinks.twitter,
    instagram: instagram !== undefined ? instagram : portfolio.socialLinks.instagram,
  };
  portfolio.updatedAt = new Date().toISOString();

  return res.status(200).json({
    success: true,
    message: "Social links updated successfully.",
    data: portfolio.socialLinks,
  });
}

module.exports = {
  getPortfolio,
  updatePersonalInfo,
  updateAbout,
  updateContact,
  updateSocialLinks,
  findOrCreatePortfolio,
};
