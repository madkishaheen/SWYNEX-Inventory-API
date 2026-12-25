# API Contract — Inventory

Base URL: `http://localhost:3000`

## Data model

| Field | Type | Required for POST | Rules |
|---|---|---:|---|
| sku | string | Yes | Non-empty; preserve as text |
| name | string | Yes | Non-empty |
| quantity | integer | Yes | 0 or greater |
| reorder_level | integer | Yes | 0 or greater |
| role | string | Yes | `owner`, `requester`, or `agent` |

## GET `/api/inventory`
Returns all records.
- `200 OK`: `{ "message": "...", "count": 24, "data": [...] }`

## POST `/api/inventory`
Creates one record. All five fields are required.
- `201 Created`: created record returned in `data`.
- `400 Bad Request`: invalid or missing input.
- `409 Conflict`: SKU already exists.

## PATCH `/api/inventory/:sku`
Updates only the fields provided in the request body.
- `200 OK`: updated record returned in `data`.
- `400 Bad Request`: empty body or invalid field/value.
- `404 Not Found`: no record has the requested SKU.

## Common error shape
```json
{
  "message": "Validation failed",
  "errors": ["quantity must be a non-negative integer."]
}
```

## Design notes
The source dataset repeats SKU values and has no unique row identifier. PATCH therefore targets the first matching SKU. This is documented as a limitation rather than silently changing the supplied data.
