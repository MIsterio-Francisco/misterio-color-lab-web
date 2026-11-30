// One entry per project and language, so project-single.njk can build
// /project/<slug>/ and /es/project/<slug>/.
const allProjects = require("./allProjects.js");

module.exports = function () {
  const projects = allProjects();
  return ["en", "es"].flatMap((lang) => projects.map((project) => ({ lang, project })));
};
