const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const dataPath = path.join(__dirname, "..", "data", "inventory.json");
const original = fs.readFileSync(dataPath, "utf8");
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "swynex-inventory-"));
const tempData = path.join(tempDir, "inventory.json");
fs.writeFileSync(tempData, original);

// Point the app at an isolated temporary data file so tests do not alter working data.
process.env.INVENTORY_DATA_FILE = tempData;
const app = require(path.join(__dirname, "..", "server.js"));
delete process.env.INVENTORY_DATA_FILE;
const http = require("node:http");

let server;
let baseUrl;

test.before(async () => {
  server = http.createServer(app);
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  await new Promise(resolve => server.close(resolve));
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test("T01 normal GET returns the 24 supplied records", async () => {
  const response = await fetch(`${baseUrl}/api/inventory`);
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.count, 24);
  assert.equal(body.data.length, 24);
});

test("T02 missing/empty POST input is rejected", async () => {
  const response = await fetch(`${baseUrl}/api/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sku: "SKU-TEST" })
  });
  const body = await response.json();
  assert.equal(response.status, 400);
  assert.equal(body.message, "Validation failed");
});

test("T03 constraint violation (negative quantity) is rejected", async () => {
  const response = await fetch(`${baseUrl}/api/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sku: "SKU-TEST",
      name: "Test item",
      quantity: -1,
      reorder_level: 0,
      role: "agent"
    })
  });
  assert.equal(response.status, 400);
});

test("POST creates a valid new record", async () => {
  const response = await fetch(`${baseUrl}/api/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sku: "SKU-TEST",
      name: "Test item",
      quantity: 4,
      reorder_level: 2,
      role: "agent"
    })
  });
  assert.equal(response.status, 201);
});

test("PATCH updates a supplied field", async () => {
  const response = await fetch(`${baseUrl}/api/inventory/SKU-TEST`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity: 8 })
  });
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.data.quantity, 8);
});

test("PATCH returns 404 for an unknown SKU", async () => {
  const response = await fetch(`${baseUrl}/api/inventory/DOES-NOT-EXIST`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity: 8 })
  });
  assert.equal(response.status, 404);
});
