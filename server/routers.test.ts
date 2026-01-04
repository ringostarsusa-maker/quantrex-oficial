import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import { COOKIE_NAME } from "../shared/const";
import type { TrpcContext } from "./_core/context";

type CookieCall = {
  name: string;
  options: Record<string, unknown>;
};

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext; clearedCookies: CookieCall[] } {
  const clearedCookies: CookieCall[] = [];

  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user-123",
    email: "test@quantrex.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    avatarUrl: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: (name: string, options: Record<string, unknown>) => {
        clearedCookies.push({ name, options });
      },
    } as TrpcContext["res"],
  };

  return { ctx, clearedCookies };
}

function createUnauthContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("auth router", () => {
  it("auth.me returns user when authenticated", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.me();

    expect(result).toBeDefined();
    expect(result?.email).toBe("test@quantrex.com");
    expect(result?.name).toBe("Test User");
  });

  it("auth.me returns null when not authenticated", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.me();

    expect(result).toBeNull();
  });

  it("auth.logout clears the session cookie", async () => {
    const { ctx, clearedCookies } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.auth.logout();

    expect(result).toEqual({ success: true });
    expect(clearedCookies).toHaveLength(1);
    expect(clearedCookies[0]?.name).toBe(COOKIE_NAME);
    expect(clearedCookies[0]?.options).toMatchObject({
      maxAge: -1,
    });
  });
});

describe("company router - validation", () => {
  it("company.create requires authentication", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.company.create({
        name: "Test Company",
        slug: "test-company",
      })
    ).rejects.toThrow();
  });

  it("company.list requires authentication", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.company.list()).rejects.toThrow();
  });
});

describe("integration router - validation", () => {
  it("integration.create validates input schema", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject invalid integration type
    await expect(
      caller.integration.create({
        companyId: 1,
        type: "invalid_type" as any,
        name: "Test Integration",
      })
    ).rejects.toThrow();
  });

  it("integration.list requires authentication", async () => {
    const ctx = createUnauthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.integration.list({ companyId: 1 })
    ).rejects.toThrow();
  });
});

describe("metric router - validation", () => {
  it("metric.create validates category enum", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject invalid category
    await expect(
      caller.metric.create({
        companyId: 1,
        name: "Test Metric",
        slug: "test-metric",
        category: "invalid_category" as any,
        type: "count",
      })
    ).rejects.toThrow();
  });

  it("metric.getData accepts valid date range", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should accept valid date strings
    const input = {
      metricId: 1,
      startDate: "2024-01-01",
      endDate: "2024-12-31",
    };

    // Valid input passes validation and returns empty array (no data)
    const result = await caller.metric.getData(input);
    expect(Array.isArray(result)).toBe(true);
  });
});

describe("dashboard router - validation", () => {
  it("dashboard.create validates type enum", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject invalid dashboard type
    await expect(
      caller.dashboard.create({
        companyId: 1,
        name: "Test Dashboard",
        type: "invalid_type" as any,
      })
    ).rejects.toThrow();
  });

  it("dashboard.addWidget validates widget type", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject invalid widget type
    await expect(
      caller.dashboard.addWidget({
        dashboardId: 1,
        type: "invalid_widget" as any,
        title: "Test Widget",
        position: { x: 0, y: 0, w: 4, h: 3 },
      })
    ).rejects.toThrow();
  });

  it("dashboard.addWidget requires position object", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject missing position
    await expect(
      caller.dashboard.addWidget({
        dashboardId: 1,
        type: "kpi_card",
        title: "Test Widget",
        position: undefined as any,
      })
    ).rejects.toThrow();
  });
});

describe("insight router - validation", () => {
  it("insight.list requires companyId", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject missing companyId
    await expect(
      caller.insight.list({} as any)
    ).rejects.toThrow();
  });

  it("insight.markAsRead requires id", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject missing id
    await expect(
      caller.insight.markAsRead({} as any)
    ).rejects.toThrow();
  });
});

describe("report router - validation", () => {
  it("report.create validates email recipients", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject invalid email format
    await expect(
      caller.report.create({
        companyId: 1,
        name: "Weekly Report",
        recipients: ["invalid-email"],
      })
    ).rejects.toThrow();
  });

  it("report.create accepts valid emails and creates report", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Valid input should pass validation and create report
    const result = await caller.report.create({
      companyId: 1,
      name: "Weekly Report",
      recipients: ["valid@email.com", "another@email.com"],
    });

    expect(result).toBeDefined();
    expect(result.name).toBe("Weekly Report");
    expect(result.recipients).toEqual(["valid@email.com", "another@email.com"]);
  });
});

describe("goal router - validation", () => {
  it("goal.create requires all fields", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Should reject missing required fields
    await expect(
      caller.goal.create({
        companyId: 1,
        metricId: 1,
        name: "Revenue Goal",
        // Missing targetValue, startDate, endDate
      } as any)
    ).rejects.toThrow();
  });
});
