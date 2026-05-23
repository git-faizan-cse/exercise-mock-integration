# API Reference

Base URL: `http://localhost:3000`

## Authentication

All requests require a Bearer token:

```
Authorization: Bearer seatbase-interview-token
```

Returns `401` if missing or incorrect.

---

## Endpoints

### `GET /users`
```bash
curl http://localhost:3001/users \
  -H "Authorization: Bearer seatbase-interview-token"
```

### `GET /users/:id`
```bash
curl http://localhost:3001/users/usr_001 \
  -H "Authorization: Bearer seatbase-interview-token"
```

Returns `404` if the user does not exist.

### `POST /users`
```bash
curl -X POST http://localhost:3001/users \
  -H "Authorization: Bearer seatbase-interview-token" \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "alice.wong@seatbase.com",
    "name": { "givenName": "Alice", "familyName": "Wong" },
    "emails": [{ "value": "alice.wong@seatbase.com", "primary": true }],
    "password": "TempPass123!"
  }'
```

Returns `409` if a user with the same `userName` already exists.

### `PATCH /users/:id`
```bash
curl -X PATCH http://localhost:3001/users/usr_001 \
  -H "Authorization: Bearer seatbase-interview-token" \
  -H "Content-Type: application/json" \
  -d '{
    "name": { "givenName": "Johnny", "familyName": "Doe" },
    "title": "VP of Engineering"
  }'
```

Returns the updated user. Returns `404` if the user does not exist.

### `DELETE /users/:id`
```bash
curl -X DELETE http://localhost:3001/users/usr_001 \
  -H "Authorization: Bearer seatbase-interview-token"
```

Returns `404` if the user does not exist.

---

## User Shape

```json
{
  "id": "usr_001",
  "userName": "john.doe@seatbase.com",
  "name": { "givenName": "John", "familyName": "Doe" },
  "emails": [{ "value": "john.doe@seatbase.com", "primary": true }],
  "active": true,
  "userType": "Member",
  "title": "Engineering Manager",
  "department": "Engineering",
  "meta": { "created": "2024-01-15T09:00:00Z", "lastModified": "2025-02-10T11:00:00Z" }
}
```

`userType` is one of: `Member`, `Guest`, `ServiceAccount`.

---

## Notes

- The database resets on every server restart.
- Created users persist only for the duration of the running session.
