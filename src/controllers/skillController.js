const { v4: uuidv4 } = require("uuid");
const { skills } = require("../models/store");

/**
 * @route GET /api/skills
 * @desc  Get all skills for logged-in user
 */
function getSkills(req, res) {
  const userSkills = skills.filter((s) => s.userId === req.user.id);
  return res.status(200).json({
    success: true,
    count: userSkills.length,
    data: userSkills,
  });
}

/**
 * @route POST /api/skills
 * @desc  Add a new skill
 */
function addSkill(req, res) {
  const { name, category, proficiency } = req.body;

  if (!name) {
    return res.status(400).json({ success: false, message: "Skill name is required." });
  }

  const validProficiency = ["beginner", "intermediate", "advanced", "expert"];
  if (proficiency && !validProficiency.includes(proficiency)) {
    return res.status(400).json({
      success: false,
      message: `Invalid proficiency. Must be one of: ${validProficiency.join(", ")}`,
    });
  }

  // Prevent duplicate skill names per user
  const duplicate = skills.find(
    (s) => s.userId === req.user.id && s.name.toLowerCase() === name.toLowerCase()
  );
  if (duplicate) {
    return res.status(409).json({ success: false, message: "You already have a skill with this name." });
  }

  const skill = {
    id: uuidv4(),
    userId: req.user.id,
    name: name.trim(),
    category: category ? category.trim() : "General",
    proficiency: proficiency || "intermediate",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  skills.push(skill);

  return res.status(201).json({
    success: true,
    message: "Skill added successfully.",
    data: skill,
  });
}

/**
 * @route PUT /api/skills/:id
 * @desc  Update a skill
 */
function updateSkill(req, res) {
  const skillIndex = skills.findIndex((s) => s.id === req.params.id);

  if (skillIndex === -1) {
    return res.status(404).json({ success: false, message: "Skill not found." });
  }
  if (skills[skillIndex].userId !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied. This is not your skill." });
  }

  const { name, category, proficiency } = req.body;
  const validProficiency = ["beginner", "intermediate", "advanced", "expert"];

  if (proficiency && !validProficiency.includes(proficiency)) {
    return res.status(400).json({
      success: false,
      message: `Invalid proficiency. Must be one of: ${validProficiency.join(", ")}`,
    });
  }

  const updated = {
    ...skills[skillIndex],
    name: name ? name.trim() : skills[skillIndex].name,
    category: category ? category.trim() : skills[skillIndex].category,
    proficiency: proficiency || skills[skillIndex].proficiency,
    updatedAt: new Date().toISOString(),
  };

  skills[skillIndex] = updated;

  return res.status(200).json({
    success: true,
    message: "Skill updated successfully.",
    data: updated,
  });
}

/**
 * @route DELETE /api/skills/:id
 * @desc  Delete a skill
 */
function deleteSkill(req, res) {
  const skillIndex = skills.findIndex((s) => s.id === req.params.id);

  if (skillIndex === -1) {
    return res.status(404).json({ success: false, message: "Skill not found." });
  }
  if (skills[skillIndex].userId !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied. This is not your skill." });
  }

  const deleted = skills.splice(skillIndex, 1)[0];

  return res.status(200).json({
    success: true,
    message: "Skill deleted successfully.",
    data: { id: deleted.id, name: deleted.name },
  });
}

module.exports = { getSkills, addSkill, updateSkill, deleteSkill };
