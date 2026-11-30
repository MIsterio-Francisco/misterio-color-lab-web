// One entry per commercial and language, so tvc-single.njk can build
// /tvc/<slug>/ and /es/tvc/<slug>/.
const tvcVideos = require("./tvcVideos.js");

module.exports = function () {
  const videos = tvcVideos();
  return ["en", "es"].flatMap((lang) => videos.map((video) => ({ lang, video })));
};
