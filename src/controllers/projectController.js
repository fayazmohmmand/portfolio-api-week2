const { v4: uuidv4 } = require("uuid");
const { projects, CATEGORIES } = require("../models/store");

/**
 * @route GET /api/projects
 * @desc  Get all projects belonging to logged-in user
 */
function getProjects(req, res) {
  const userProjects = projects.filter((p) => p.userId === req.user.id);
  return res.status(200).json({
    success: true,
    count: userProjects.length,
    data: userProjects,
  });
}

/**
 * @route GET /api/projects/search?name=&tech=&category=
 * @desc  Search projects by name, technology, or category
 */
function searchProjects(req, res) {
  const { name, tech, category } = req.query;
  let results = projects.filter((p) => p.userId === req.user.id);

  if (name) {
    const q = name.toLowerCase();
    results = results.filter((p) => p.title.toLowerCase().includes(q));
  }

  if (tech) {
    const q = tech.toLowerCase();
    results = results.filter((p) =>
      p.techStack.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (category) {
    const q = category.toLowerCase();
    results = results.filter((p) => p.category && p.category.toLowerCase() === q);
  }

  return res.status(200).json({
    success: true,
    count: results.length,
    filters: { name: name || null, tech: tech || null, category: category || null },
    data: results,
  });
}

/**
 * @route GET /api/projects/:id
 * @desc  Get single project
 */
function getProjectById(req, res) {
  const project = projects.find((p) => p.id === req.params.id);

  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }
  if (project.userId !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied. This is not your project." });
  }

  return res.status(200).json({ success: true, data: project });
}

/**
 * @route POST /api/projects
 * @desc  Add new project
 */
function addProject(req, res) {
  const { title, description, techStack, category, githubUrl, liveUrl, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({ success: false, message: "Title and description are required." });
  }

  if (category && !CATEGORIES.includes(category)) {
    return res.status(400).json({
      success: false,
      message: `Invalid category. Must be one of: ${CATEGORIES.join(", ")}`,
    });
  }

  const validStatuses = ["completed", "in-progress", "planned"];
  const projectStatus = status && validStatuses.includes(status) ? status : "in-progress";

  const project = {
    id: uuidv4(),
    userId: req.user.id,
    title: title.trim(),
    description: description.trim(),
    techStack: Array.isArray(techStack) ? techStack : (techStack ? [techStack] : []),
    category: category || "Web Development",
    githubUrl: githubUrl || null,
    liveUrl: liveUrl || null,
    status: projectStatus,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  projects.push(project);

  return res.status(201).json({
    success: true,
    message: "Project added successfully.",
    data: project,
  });
}

/**
 * @route PUT /api/projects/:id
 * @desc  Edit project
 */
function updateProject(req, res) {
  const projectIndex = projects.findIndex((p) => p.id === req.params.id);

  if (projectIndex === -1) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }
  if (projects[projectIndex].userId !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied. This is not your project." });
  }

  const { title, description, techStack, category, githubUrl, liveUrl, status } = req.body;
  const validStatuses = ["completed", "in-progress", "planned"];

  if (category && !CATEGORIES.includes(category)) {
    return res.status(400).json({
      success: false,
      message: `Invalid category. Must be one of: ${CATEGORIES.join(", ")}`,
    });
  }

  const updated = {
    ...projects[projectIndex],
    title: title ? title.trim() : projects[projectIndex].title,
    description: description ? description.trim() : projects[projectIndex].description,
    techStack: techStack !== undefined
      ? (Array.isArray(techStack) ? techStack : [techStack])
      : projects[projectIndex].techStack,
    category: category || projects[projectIndex].category,
    githubUrl: githubUrl !== undefined ? githubUrl : projects[projectIndex].githubUrl,
    liveUrl: liveUrl !== undefined ? liveUrl : projects[projectIndex].liveUrl,
    status: status && validStatuses.includes(status) ? status : projects[projectIndex].status,
    updatedAt: new Date().toISOString(),
  };

  projects[projectIndex] = updated;

  return res.status(200).json({
    success: true,
    message: "Project updated successfully.",
    data: updated,
  });
}

/**
 * @route DELETE /api/projects/:id
 * @desc  Delete project
 */
function deleteProject(req, res) {
  const projectIndex = projects.findIndex((p) => p.id === req.params.id);

  if (projectIndex === -1) {
    return res.status(404).json({ success: false, message: "Project not found." });
  }
  if (projects[projectIndex].userId !== req.user.id) {
    return res.status(403).json({ success: false, message: "Access denied. This is not your project." });
  }

  const deleted = projects.splice(projectIndex, 1)[0];

  return res.status(200).json({
    success: true,
    message: "Project deleted successfully.",
    data: { id: deleted.id, title: deleted.title },
  });
}

module.exports = {
  getProjects,
  getProjectById,
  addProject,
  updateProject,
  deleteProject,
  searchProjects,
};
