import { describe, expect, it } from "vitest";
import {
  demoContacts,
  demoMetrics,
  demoFunnelData,
  DEMO_INTEGRATIONS,
  DEMO_USER,
  DEMO_COMPANY,
  DEMO_NOTIFICATIONS,
  DEMO_CALL_SCENARIOS,
} from "@shared/demo-data";
import type { DemoContact } from "@shared/demo-data/contacts";
import type { DemoMetric } from "@shared/demo-data/metrics";

describe("Demo Data Module", () => {
  describe("demoContacts", () => {
    it("should have exactly 8 contacts", () => {
      expect(demoContacts).toHaveLength(8);
    });

    it("should have all required contact properties", () => {
      demoContacts.forEach((contact: DemoContact) => {
        expect(contact).toHaveProperty("id");
        expect(contact).toHaveProperty("name");
        expect(contact).toHaveProperty("email");
        expect(contact).toHaveProperty("phone");
        expect(contact).toHaveProperty("company");
        expect(contact).toHaveProperty("role");
        expect(contact).toHaveProperty("status");
        expect(contact).toHaveProperty("value");
        expect(contact).toHaveProperty("lastContact");
        expect(contact).toHaveProperty("nextFollowUp");
        expect(contact).toHaveProperty("notes");
        expect(contact).toHaveProperty("source");
        expect(contact).toHaveProperty("tags");
      });
    });

    it("should have valid status values", () => {
      const validStatuses = ["lead", "prospect", "customer", "churned"];
      demoContacts.forEach((contact: DemoContact) => {
        expect(validStatuses).toContain(contact.status);
      });
    });

    it("should have valid email format", () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      demoContacts.forEach((contact: DemoContact) => {
        expect(emailRegex.test(contact.email)).toBe(true);
      });
    });

    it("should have non-negative value for all contacts", () => {
      demoContacts.forEach((contact: DemoContact) => {
        expect(contact.value).toBeGreaterThanOrEqual(0);
      });
    });

    it("should have unique IDs", () => {
      const ids = demoContacts.map((c: DemoContact) => c.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });

  describe("demoMetrics", () => {
    it("should have at least 8 metrics", () => {
      expect(demoMetrics.length).toBeGreaterThanOrEqual(8);
    });

    it("should have all required metric properties", () => {
      demoMetrics.forEach((metric: DemoMetric) => {
        expect(metric).toHaveProperty("id");
        expect(metric).toHaveProperty("name");
        expect(metric).toHaveProperty("value");
        expect(metric).toHaveProperty("formattedValue");
        expect(metric).toHaveProperty("change");
        expect(metric).toHaveProperty("changeType");
        expect(metric).toHaveProperty("target");
        expect(metric).toHaveProperty("progress");
        expect(metric).toHaveProperty("trend");
        expect(metric).toHaveProperty("category");
      });
    });

    it("should have valid changeType values", () => {
      const validChangeTypes = ["increase", "decrease", "neutral"];
      demoMetrics.forEach((metric: DemoMetric) => {
        expect(validChangeTypes).toContain(metric.changeType);
      });
    });

    it("should have valid category values", () => {
      const validCategories = ["marketing", "sales", "finance", "operations"];
      demoMetrics.forEach((metric: DemoMetric) => {
        expect(validCategories).toContain(metric.category);
      });
    });

    it("should have trend arrays with 6 data points", () => {
      demoMetrics.forEach((metric: DemoMetric) => {
        expect(metric.trend).toHaveLength(6);
      });
    });
  });

  describe("demoFunnelData", () => {
    it("should have 6 funnel stages", () => {
      expect(demoFunnelData).toHaveLength(6);
    });

    it("should have all required funnel properties", () => {
      demoFunnelData.forEach((stage) => {
        expect(stage).toHaveProperty("stage");
        expect(stage).toHaveProperty("value");
        expect(stage).toHaveProperty("percentage");
      });
    });

    it("should start at 100% and decrease", () => {
      expect(demoFunnelData[0].percentage).toBe(100);
      for (let i = 1; i < demoFunnelData.length; i++) {
        expect(demoFunnelData[i].percentage).toBeLessThan(demoFunnelData[i - 1].percentage);
      }
    });
  });

  describe("DEMO_INTEGRATIONS", () => {
    it("should have all major integrations", () => {
      expect(DEMO_INTEGRATIONS).toHaveProperty("googleSheets");
      expect(DEMO_INTEGRATIONS).toHaveProperty("gmail");
      expect(DEMO_INTEGRATIONS).toHaveProperty("googleCalendar");
      expect(DEMO_INTEGRATIONS).toHaveProperty("crm");
      expect(DEMO_INTEGRATIONS).toHaveProperty("whatsapp");
      expect(DEMO_INTEGRATIONS).toHaveProperty("stripe");
      expect(DEMO_INTEGRATIONS).toHaveProperty("socialMedia");
    });

    it("should have all integrations connected in demo mode", () => {
      expect(DEMO_INTEGRATIONS.googleSheets.connected).toBe(true);
      expect(DEMO_INTEGRATIONS.gmail.connected).toBe(true);
      expect(DEMO_INTEGRATIONS.googleCalendar.connected).toBe(true);
      expect(DEMO_INTEGRATIONS.crm.connected).toBe(true);
      expect(DEMO_INTEGRATIONS.whatsapp.connected).toBe(true);
      expect(DEMO_INTEGRATIONS.stripe.connected).toBe(true);
    });

    it("should have valid email format in integration configs", () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      expect(emailRegex.test(DEMO_INTEGRATIONS.googleSheets.email)).toBe(true);
      expect(emailRegex.test(DEMO_INTEGRATIONS.gmail.email)).toBe(true);
    });
  });

  describe("DEMO_USER", () => {
    it("should have all required user properties", () => {
      expect(DEMO_USER).toHaveProperty("id");
      expect(DEMO_USER).toHaveProperty("name");
      expect(DEMO_USER).toHaveProperty("email");
      expect(DEMO_USER).toHaveProperty("role");
    });

    it("should have admin role", () => {
      expect(DEMO_USER.role).toBe("admin");
    });
  });

  describe("DEMO_COMPANY", () => {
    it("should have all required company properties", () => {
      expect(DEMO_COMPANY).toHaveProperty("name");
      expect(DEMO_COMPANY).toHaveProperty("email");
      expect(DEMO_COMPANY).toHaveProperty("domain");
    });
  });

  describe("DEMO_NOTIFICATIONS", () => {
    it("should have at least 4 notifications", () => {
      expect(DEMO_NOTIFICATIONS.length).toBeGreaterThanOrEqual(4);
    });

    it("should have all required notification properties", () => {
      DEMO_NOTIFICATIONS.forEach((notif) => {
        expect(notif).toHaveProperty("id");
        expect(notif).toHaveProperty("type");
        expect(notif).toHaveProperty("title");
        expect(notif).toHaveProperty("message");
        expect(notif).toHaveProperty("time");
        expect(notif).toHaveProperty("read");
      });
    });

    it("should have valid notification types", () => {
      const validTypes = ["lead", "meeting", "payment", "alert"];
      DEMO_NOTIFICATIONS.forEach((notif) => {
        expect(validTypes).toContain(notif.type);
      });
    });
  });

  describe("DEMO_CALL_SCENARIOS", () => {
    it("should have at least 3 call scenarios", () => {
      expect(DEMO_CALL_SCENARIOS.length).toBeGreaterThanOrEqual(3);
    });

    it("should have all required scenario properties", () => {
      DEMO_CALL_SCENARIOS.forEach((scenario) => {
        expect(scenario).toHaveProperty("id");
        expect(scenario).toHaveProperty("type");
        expect(scenario).toHaveProperty("contact");
        expect(scenario).toHaveProperty("scenario");
        expect(scenario).toHaveProperty("script");
        expect(scenario).toHaveProperty("expectedResponses");
      });
    });

    it("should have valid call types", () => {
      const validTypes = ["sales", "collection", "support"];
      DEMO_CALL_SCENARIOS.forEach((scenario) => {
        expect(validTypes).toContain(scenario.type);
      });
    });

    it("should have script with at least 3 lines", () => {
      DEMO_CALL_SCENARIOS.forEach((scenario) => {
        expect(scenario.script.length).toBeGreaterThanOrEqual(3);
      });
    });
  });
});

describe("Demo Mode Lead Operations", () => {
  it("should filter leads by status", () => {
    const customerLeads = demoContacts.filter((c: DemoContact) => c.status === "customer");
    const prospectLeads = demoContacts.filter((c: DemoContact) => c.status === "prospect");
    const leadLeads = demoContacts.filter((c: DemoContact) => c.status === "lead");

    expect(customerLeads.length).toBeGreaterThan(0);
    expect(prospectLeads.length).toBeGreaterThan(0);
    expect(leadLeads.length).toBeGreaterThan(0);
  });

  it("should calculate total pipeline value", () => {
    const totalValue = demoContacts.reduce((sum: number, c: DemoContact) => sum + c.value, 0);
    expect(totalValue).toBeGreaterThan(0);
  });

  it("should find high-value leads (value > 50000)", () => {
    const highValueLeads = demoContacts.filter((c: DemoContact) => c.value > 50000);
    expect(highValueLeads.length).toBeGreaterThan(0);
  });

  it("should filter by source", () => {
    const sources = [...new Set(demoContacts.map((c: DemoContact) => c.source))];
    expect(sources.length).toBeGreaterThan(1);
  });
});
