const http = require("node:http");
const os = require("node:os");

const PORT = process.env.PORT || 3000;
const APP_ENV = process.env.APP_ENV || "production";

const server = http.createServer((req, res) => {
  const url = req.url || "/";

  if (url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        status: "ok",
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString()
      })
    );
    return;
  }

  if (url === "/api/info") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        app: "simple-node-argocd-app",
        environment: APP_ENV,
        hostname: os.hostname(),
        platform: `${os.type()} (${os.arch()})`,
        nodeVersion: process.version
      })
    );
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(
    JSON.stringify({
      message: "Halo dari aplikasi Node.js yang di-deploy lewat Argo CD!",
      endpoints: ["/", "/health", "/api/info"]
    })
  );
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server berjalan di http://0.0.0.0:${PORT} (env: ${APP_ENV})`);
});
