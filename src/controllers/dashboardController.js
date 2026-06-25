const { projects, skills, CATEGORIES } = require("../models/store");
const { findOrCreatePortfolio } = require("./portfolioController");

/**
 * @route GET /api/dashboard
 * @desc  Get dashboard statistics for logged-in user
 */
function getDashboard(req, res) {
  const userId = req.user.id;

  const userProjects = projects.filter((p) => p.userId === userId);
  const userSkills   = skills.filter((s) => s.userId === userId);
  const portfolio    = findOrCreatePortfolio(userId);

  // Category breakdown
  const categoryCounts = {};
  CATEGORIES.forEach((cat) => {
    categoryCounts[cat] = userProjects.filter((p) => p.category === cat).length;
  });

  // Project status breakdown
  const statusCounts = {
    completed:   userProjects.filter((p) => p.status === "completed").length,
    "in-progress": userProjects.filter((p) => p.status === "in-progress").length,
    planned:     userProjects.filter((p) => p.status === "planned").length,
  };

  // Skill proficiency breakdown
  const proficiencyCounts = {
    beginner:     userSkills.filter((s) => s.proficiency === "beginner").length,
    intermediate: userSkills.filter((s) => s.proficiency === "intermediate").length,
    advanced:     userSkills.filter((s) => s.proficiency === "advanced").length,
    expert:       userSkills.filter((s) => s.proficiency === "expert").length,
  };

  // Most used technologies across all projects
  const techCount = {};
  userProjects.forEach((p) => {
    p.techStack.forEach((t) => {
      techCount[t] = (techCount[t] || 0) + 1;
    });
  });
  const topTechnologies = Object.entries(techCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  return res.status(200).json({
    success: true,
    data: {
      overview: {
        totalProjects: userProjects.length,
        totalSkills:   userSkills.length,
        profileComplete: !!(
          portfolio.personalInfo.fullName &&
          portfolio.about.summary &&
          portfolio.contact.email
        ),
      },
      projects: {
        total: userProjects.length,
        byStatus: statusCounts,
        byCategory: categoryCounts,
      },
      skills: {
        total: userSkills.length,
        byProficiency: proficiencyCounts,
      },
      topTechnologies,
    },
  });
}

module.exports = { getDashboard };
