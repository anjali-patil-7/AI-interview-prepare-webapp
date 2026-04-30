import { config } from "./config/env";
import app from "./app";
import { connectDB } from "./config/db";
import http from "http";

const start = async () => {
  await connectDB();

  const server = http.createServer(app);

  server.on("error", (err: NodeJS.ErrnoException) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `\n❌ Port ${config.PORT} is already in use!\n` +
        `   → Kill the process: Get-NetTCPConnection -LocalPort ${config.PORT} | ` +
        `ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }\n` +
        `   → Or change PORT in backend/.env and frontend/.env\n`
      );
    } else {
      console.error("❌ Server error:", err.message);
    }
    process.exit(1);
  });

  server.listen(config.PORT, () => {
    console.log(`\n🚀 Server running at http://localhost:${config.PORT}`);
    console.log(`   Environment : ${config.NODE_ENV}`);
    console.log(`   Health check: http://localhost:${config.PORT}/api/health\n`);
  });

  // Graceful shutdown
  const shutdown = () => {
    console.log("\n🛑 Shutting down gracefully...");
    server.close(() => {
      console.log("✅ HTTP server closed.");
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
};

start().catch((err) => {
  console.error("❌ Failed to start server:", err);
  process.exit(1);
});