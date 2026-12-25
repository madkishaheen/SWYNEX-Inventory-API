# SWYNEX-Inventory-API
Inventory REST API using Node.js and Express.js

## 1. Project Overview
This project is an Inventory Management REST API developed as part of the SWYNEX Backend Development Internship Task – Specify Endpoints.

The API allows users to retrieve, create, and update inventory records using HTTP methods.

## 2. Technologies Used
- Node.js
- Express.js
- JavaScript
- JSON (for data storage)

## 3. API Endpoints

### GET – Retrieve Inventory
**Endpoint:** `GET /api/inventory`

Returns all inventory records.

### POST – Create Inventory
**Endpoint:** `POST /api/inventory`

Creates a new inventory record.

Example request body:
```json
{
  "sku": "SKU-NEW-001",
  "name": "Test Product",
  "quantity": 15,
  "reorder_level": 5,
  "role": "owner"
}
```

### PATCH – Update Inventory
**Endpoint:** `PATCH /api/inventory/:sku`

Updates selected fields of an existing inventory record.

Example request body:
```json
{
  "quantity": 20
}
```

## 4. Validation
The API validates:
- Required fields.
- Non-empty SKU and product name.
- Non-negative integer values for quantity and reorder level.
- Valid role values.
- Duplicate SKU entries.

Invalid requests return appropriate error responses.

## 5. Installation and Setup

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal.
4. Install dependencies:

```bash
npm install
```

5. Start the development server:

```bash
npm run dev
```

The API runs at:

`http://localhost:3000`

## 6. Testing
The API was manually tested using PowerShell requests.

- GET endpoint: Successfully retrieved 24 initial inventory records.
- POST endpoint: Successfully created a new inventory record.
- PATCH endpoint: Successfully updated the product quantity.
- Validation: Rejected a negative quantity with HTTP 400.

Automated tests are available using:

```bash
npm test
```

## 7. Project Structure

- `server.js` – Express server and API routes.
- `package.json` – Project dependencies and scripts.
- `data/inventory.json` – Inventory data.
- `data/practice-data.csv` – Practice dataset.
- `tests/api.test.js` – Automated tests.
- `API-CONTRACT.md` – API documentation.

## 8. Conclusion
This project demonstrates basic REST API development using Node.js and Express.js, including CRUD-related operations, request validation, and JSON-based data storage.
