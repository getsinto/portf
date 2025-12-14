import { describe, it, expect } from "vitest";
import { GET } from "../health/route";

describe("Health Check API", () => {
  it("should return 200 status", async () => {
    const response = await GET();
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json).toHaveProperty("status");
    expect(json.status).toBe("ok");
    expect(json).toHaveProperty("timestamp");
  });
});


