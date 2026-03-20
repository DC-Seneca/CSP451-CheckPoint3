const request = require("supertest");
const app = require("../src/app");

describe("GET /health", () => {
  test("returns 200 and healthy status", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("healthy");
  });

  test("returns uptime as a number", async () => {
    const res = await request(app).get("/health");
    expect(res.body).toHaveProperty("uptime");
    expect(typeof res.body.uptime).toBe("number");
  });
});
