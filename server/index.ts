import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "./routers";
import { createContext } from "./_core/context";
import leadsRouter from "./api/leads";
import airtableSyncRouter from "./routers/airtable-sync";
import exportRouter from "./routers/export";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Middleware
  // Raw body para webhook do Stripe
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req: any, res: any) => {
      const { handleStripeWebhook } = await import("./_core/webhook");
      handleStripeWebhook(req, res);
    }
  );

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // TRPC middleware
  app.use(
    "/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext: createContext,
    })
  );

  // API routes
  app.use("/api/leads", leadsRouter);
  app.use("/api/airtable", airtableSyncRouter);
  app.use("/api/export", exportRouter);

  // Serve static files from dist/public in production
  const staticPath =
    process.env.NODE_ENV === "production"
      ? path.resolve(__dirname, "public")
      : path.resolve(__dirname, "..", "dist", "public");

  app.use(express.static(staticPath));

  // Handle client-side routing - serve index.html for all routes
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  const port = process.env.PORT || 3000;

  server.listen(port, () => {
  });
}

startServer().catch(console.error);
