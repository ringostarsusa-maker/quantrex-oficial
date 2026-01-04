import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import integrationsRouter from "../integrations";
import integrationsApiRouter from "../api/integrations-api";
import oliverApiRouter from "../api/oliver-api";
import documentsApiRouter from "../api/documents-api";
import demoApiRouter from "../api/demo-api";
import ragApiRouter from "../api/rag-api";
import retellApiRouter from "../api/retell-api";
import { errorHandler, notFoundHandler } from "./error-middleware";
import { aiRateLimiter, uploadRateLimiter, generalRateLimiter } from "./rate-limiter";
import { logStartupStatus } from "./env-validation";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  logStartupStatus();
  
  const app = express();
  const server = createServer(app);
  
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  
  app.use("/api/", generalRateLimiter);
  
  registerOAuthRoutes(app);
  
  app.use("/api/integrations", integrationsRouter);
  app.use("/api", integrationsApiRouter);
  
  app.use("/api/oliver", aiRateLimiter, oliverApiRouter);
  
  app.use("/api/documents/upload", uploadRateLimiter);
  app.use("/api/documents/chat", aiRateLimiter);
  app.use("/api/documents/summary", aiRateLimiter);
  app.use("/api/documents/compare", aiRateLimiter);
  app.use("/api/documents", documentsApiRouter);
  
  // Demo mode API (no auth required for demo exploration)
  app.use("/api/demo", demoApiRouter);
  
  // RAG API (knowledge base search and answers)
  app.use("/api/rag", aiRateLimiter, ragApiRouter);
  
  // Retell AI API (voice calls)
  app.use("/api/retell", retellApiRouter);
  
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // API 404 handler
  app.use("/api/*", notFoundHandler);
  
  // Global error handler
  app.use(errorHandler);
  
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "5000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
  }

  server.listen(port, () => {
  });
}

startServer().catch(console.error);
