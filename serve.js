// Minimal static server for previewing the prototype
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, types = { ".html": "text/html", ".png": "image/png", ".svg": "image/svg+xml", ".otf": "font/otf", ".js": "text/javascript", ".css": "text/css" };
http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!p.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(p)] || "application/octet-stream" });
    res.end(data);
  });
}).listen(process.env.PORT || 4173, () => console.log("ready"));
