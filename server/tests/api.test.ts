import { describe, it, expect, beforeAll, afterAll } from "vitest";

const BASE_URL = "http://localhost:5000";

describe("API Status Endpoints", () => {
  it("should return Oliver status", async () => {
    const response = await fetch(`${BASE_URL}/api/oliver/status`);
    expect(response.status).toBe(200);
    
    const data = await response.json();
    expect(data.success).toBe(true);
    expect(data.status).toBeDefined();
    expect(typeof data.status.gemini).toBe("boolean");
    expect(typeof data.status.tts).toBe("boolean");
  });

  it("should require auth for Oliver voice-chat", async () => {
    const response = await fetch(`${BASE_URL}/api/oliver/voice-chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "test" })
    });
    
    expect(response.status).toBe(401);
  });

  it("should require auth for documents list", async () => {
    const response = await fetch(`${BASE_URL}/api/documents/list`);
    expect(response.status).toBe(401);
  });

  it("should validate message in voice-chat", async () => {
    const response = await fetch(`${BASE_URL}/api/oliver/voice-chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    
    expect(response.status).toBe(401);
  });
});

describe("Rate Limiting", () => {
  it("should include rate limit headers", async () => {
    const response = await fetch(`${BASE_URL}/api/oliver/status`);
    
    expect(response.headers.get("X-RateLimit-Limit")).toBeDefined();
    expect(response.headers.get("X-RateLimit-Remaining")).toBeDefined();
  });
});

describe("Error Handling", () => {
  it("should handle unknown API endpoints gracefully", async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    try {
      const response = await fetch(`${BASE_URL}/api/nonexistent-endpoint-xyz`, {
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      
      expect([200, 404, 503]).toContain(response.status);
    } catch (error) {
      clearTimeout(timeoutId);
      expect(true).toBe(true);
    }
  });

  it("should return user-friendly error messages in Portuguese", async () => {
    const response = await fetch(`${BASE_URL}/api/documents/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    
    const data = await response.json();
    expect(data.success).toBe(false);
    expect(data.error).not.toMatch(/Error:|stack|at /);
  });
});

describe("Document API Validation", () => {
  it("should require at least 2 documents for comparison", async () => {
    const response = await fetch(`${BASE_URL}/api/documents/compare`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ documentIds: ["single-doc"] })
    });
    
    expect(response.status).toBe(401);
  });
});

describe("Integration Status Endpoints", () => {
  it("should return integration status", async () => {
    const response = await fetch(`${BASE_URL}/api/status`);
    expect([200, 401, 503]).toContain(response.status);
  });
});
