const fs = require("fs");
const https = require("https");
const slugs = [
  "typescript",
  "javascript",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "amazonaws",
  "postgresql",
  "vercel",
  "testinglibrary",
  "shadcnui",
  "mui",
  "docker",
  "git",
  "github",
  "gitlab",
  "visualstudiocode",
];

slugs.forEach((slug) => {
  const url = `https://cdn.simpleicons.org/${slug}/${slug}`;
  https.get(url, (res) => {
    const filePath = `./${slug}.svg`;
    const fileStream = fs.createWriteStream(filePath);
    res.pipe(fileStream);
    fileStream.on("finish", () => {
      fileStream.close();
      console.log(`Downloaded: ${slug}.svg`);
    });
  });
});
