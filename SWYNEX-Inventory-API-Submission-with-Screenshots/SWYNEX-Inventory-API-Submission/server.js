const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const DATA_FILE = process.env.INVENTORY_DATA_FILE || path.join(__dirname, "data", "inventory.json");

function readInventory() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeInventory(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2) + "\n");
}

function validateRecord(input, { partial = false } = {}) {
  const errors = [];
  const allowed = ["sku", "name", "quantity", "reorder_level", "role"];

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return ["Request body must be a JSON object."];
  }

  for (const key of Object.keys(input)) {
    if (!allowed.includes(key)) errors.push(`Unknown field: ${key}`);
  }

  const required = partial ? Object.keys(input) : allowed;
  for (const key of required) {
    if (!(key in input)) errors.push(`Missing field: ${key}`);
  }

  if (!partial && !input.sku) errors.push("sku is required.");
  if ("sku" in input && (typeof input.sku !== "string" || !input.sku.trim())) {
    errors.push("sku must be a non-empty string.");
  }
  if ("name" in input && (typeof input.name !== "string" || !input.name.trim())) {
    errors.push("name must be a non-empty string.");
  }
  for (const key of ["quantity", "reorder_level"]) {
    if (key in input && (!Number.isInteger(input[key]) || input[key] < 0)) {
      errors.push(`${key} must be a non-negative integer.`);
    }
  }
  if ("role" in input && !["owner", "requester", "agent"].includes(input.role)) {
    errors.push("role must be owner, requester, or agent (the values in the supplied practice data).");
  }
  if (partial && Object.keys(input).length === 0) {
    errors.push("PATCH body must contain at least one field.");
  }
  return errors;
}

// Health check
app.get("/", (req, res) => {
  res.status(200).json({ message: "SWYNEX Inventory API is running." });
});

// GET: return all inventory rows
app.get("/api/inventory", (req, res) => {
  res.status(200).json({
    message: "Inventory retrieved successfully",
    count: readInventory().length,
    data: readInventory()
  });
});

// POST: append a new inventory row
app.post("/api/inventory", (req, res) => {
  const errors = validateRecord(req.body);
  if (errors.length) return res.status(400).json({ message: "Validation failed", errors });

  const items = readInventory();
  if (items.some(item => item.sku === req.body.sku)) {
    return res.status(409).json({ message: "An inventory record with this SKU already exists." });
  }

  const created = {
    sku: req.body.sku.trim(),
    name: req.body.name.trim(),
    quantity: req.body.quantity,
    reorder_level: req.body.reorder_level,
    role: req.body.role
  };
  items.push(created);
  writeInventory(items);
  return res.status(201).json({ message: "Inventory record created", data: created });
});

// PATCH: update supplied fields for the first matching SKU
app.patch("/api/inventory/:sku", (req, res) => {
  const errors = validateRecord(req.body, { partial: true });
  if (errors.length) return res.status(400).json({ message: "Validation failed", errors });

  const items = readInventory();
  const index = items.findIndex(item => item.sku === req.params.sku);
  if (index === -1) return res.status(404).json({ message: "Inventory record not found." });

  const updated = { ...items[index], ...req.body };
  const fullErrors = validateRecord(updated);
  if (fullErrors.length) return res.status(400).json({ message: "Validation failed", errors: fullErrors });

  items[index] = updated;
  writeInventory(items);
  return res.status(200).json({ message: "Inventory record updated", data: updated });
});

// Consistent JSON response for malformed JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON request body." });
  }
  next(err);
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}

module.exports = app;
