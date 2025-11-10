import { expect } from "chai";

const BASE = "http://localhost:3001";

describe("Testing basic database functionality", function () {
  this.timeout(8000);

  let createdId = null;

  it("should get all tasks", async () => {
    const res = await fetch(`${BASE}/tasks`);

    if (!res.headers.get("content-type")?.includes("application/json")) {
      const text = await res.text();
      throw new Error(`Expected JSON, got: ${res.status} ${res.statusText}\n${text}`);
    }

    const data = await res.json();
    expect(res.status).to.equal(200);
    expect(data).to.be.an("array");
    if (data.length > 0) {
      expect(data[0]).to.include.all.keys(["id", "description"]);
    }
  });

  it("should create a new task", async () => {
    const res = await fetch(`${BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ description: "Mocha test task" }),
    });

    const data = await res.json();
    expect(res.status).to.equal(201);
    expect(data).to.include.all.keys(["id", "description"]);
    expect(data.description).to.equal("Mocha test task");

    createdId = data.id; 
  });

  it("should not create a new task without description", async () => {
    const res = await fetch(`${BASE}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}), 
    });

    expect(res.status).to.equal(400);
  });

  it("should delete task", async () => {
    const res = await fetch(`${BASE}/tasks/${createdId}`, { method: "DELETE" });

    if (!res.headers.get("content-type")?.includes("application/json")) {
      const text = await res.text();
      throw new Error(`Expected JSON, got: ${res.status} ${res.statusText}\n${text}`);
    }

    const body = await res.json(); 
    expect(res.status).to.equal(200);
    expect(Number(body.id)).to.equal(Number(createdId));
  });
});
