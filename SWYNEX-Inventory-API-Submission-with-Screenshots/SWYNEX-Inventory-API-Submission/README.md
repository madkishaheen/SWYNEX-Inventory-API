# SWYNEX Inventory Management API

A simulated inventory REST API for the Backend Development Internship task “Specify endpoints”.

## Requirements
- Node.js LTS
- npm

## Setup (Windows)
1. Extract the ZIP file.
2. Open the extracted `SWYNEX-Inventory-API-Submission` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install packages:
   ```cmd
   npm.cmd install
   ```
5. Start development server:
   ```cmd
   npm.cmd run dev
   ```
   If Nodemon is unavailable, use `npm.cmd start`.
6. Open `http://localhost:3000/` to check the server.
7. Open `http://localhost:3000/api/inventory` to retrieve all 24 source records.

## Endpoints

| Method | Route | Success | Purpose |
|---|---|---:|---|
| GET | `/api/inventory` | 200 | Return all inventory records |
| POST | `/api/inventory` | 201 | Create a new inventory record |
| PATCH | `/api/inventory/:sku` | 200 | Partially update the first record matching SKU |

## Example POST body
```json
{
  "sku": "SKU-009",
  "name": "Sample D",
  "quantity": 5,
  "reorder_level": 3,
  "role": "agent"
}
```

## Example PATCH
`PATCH /api/inventory/SKU-009`
```json
{ "quantity": 7 }
```

## Validation and status codes
- 400: missing/empty required fields, invalid types, negative/non-integer quantities, unknown fields, or invalid JSON.
- 404: PATCH SKU does not exist.
- 409: POST attempts to create a SKU already present.
- 200: GET/PATCH success.
- 201: POST success.

## Input assumptions and limitations
- The supplied CSV has 24 rows and five fields: `sku`, `name`, `quantity`, `reorder_level`, `role`.
- SKU values are preserved as text.
- The source file repeats SKU values (for example, SKU-001 occurs three times). These rows are preserved in the original input and working JSON. POST prevents creating a further duplicate SKU. PATCH updates the first matching row because the supplied source data does not contain a separate unique row ID.
- `quantity` and `reorder_level` are treated as non-negative integers.
- The only role values present in the supplied data are `owner`, `requester`, and `agent`; this project accepts those values.
- The project is a local practice simulation. It has no authentication, database, production deployment, or real user data.
- `data/practice-data.csv` is the original transcribed input copy. `data/inventory.json` is the working JSON copy used by the API. The original CSV is not modified by API requests.

## Tests
Run:
```cmd
npm.cmd test
```
The automated tests use a temporary copy of the inventory JSON and restore the working file afterward.
