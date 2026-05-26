# API Documentation Template

Use this template when documenting a resource's API endpoints.

---

# {{Resource}} API

Base URL: `/api/{{resources}}`

## Endpoints

### List {{Resources}}

```
GET /api/{{resources}}
```

**Query Parameters:**

| Parameter | Type   | Description              |
|-----------|--------|--------------------------|
| ...       | string | Filter by ...            |

**Response:** `200 OK`

```json
[
  {
    "id": "uuid",
    ...
  }
]
```

---

### Get {{Resource}}

```
GET /api/{{resources}}/:id
```

**Response:** `200 OK`

```json
{
  "id": "uuid",
  ...
}
```

**Errors:** `404 Not Found`

---

### Create {{Resource}}

```
POST /api/{{resources}}
```

**Request Body:**

```json
{
  "field": "value (required)",
  "optionalField": "value (optional)"
}
```

**Response:** `201 Created`

**Errors:** `400 Bad Request` (validation)

---

### Update {{Resource}}

```
PATCH /api/{{resources}}/:id
```

**Request Body:** Any subset of creation fields.

**Response:** `200 OK`

**Errors:** `400 Bad Request`, `404 Not Found`

---

### Delete {{Resource}}

```
DELETE /api/{{resources}}/:id
```

**Response:** `204 No Content`

**Errors:** `404 Not Found`

---

## Example: curl

```bash
# List all
curl http://localhost:3000/api/{{resources}}

# Create
curl -X POST http://localhost:3000/api/{{resources}} \
  -H "Content-Type: application/json" \
  -d '{"field": "value"}'

# Get by ID
curl http://localhost:3000/api/{{resources}}/SOME-UUID

# Update
curl -X PATCH http://localhost:3000/api/{{resources}}/SOME-UUID \
  -H "Content-Type: application/json" \
  -d '{"field": "new value"}'

# Delete
curl -X DELETE http://localhost:3000/api/{{resources}}/SOME-UUID
```
