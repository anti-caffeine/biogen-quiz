// Petit script de build : assemble src/* en un seul fichier index.html autonome.
const fs = require("fs");
const path = require("path");
const root = __dirname;
const read = (p) => fs.readFileSync(path.join(root, "src", p), "utf8");

const template = read("template.html");
const css = read("styles.css");
const data = read("data.js");
const examData = read("exam-data.js");
const app = read("app.js");

const html = template
  .replace("/*__CSS__*/", () => css)
  .replace("/*__DATA__*/", () => data)
  .replace("/*__EXAM_DATA__*/", () => examData)
  .replace("/*__APP__*/", () => app);

fs.writeFileSync(path.join(root, "index.html"), html, "utf8");
console.log("index.html généré :", (html.length / 1024).toFixed(1) + " Ko");
