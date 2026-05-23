# Exercise Instructions

## Overview

Build an integration against the Seatbase user management API using `@seatbasehq/integration-kit`. Users must be returned in the unified `UnifiedUser` format.

See [SETUP.md](./SETUP.md) to get the API running and [API.md](./API.md) for the endpoint reference.

---

## What to Build

| Operation | Description |
|---|---|
| `getUsers` | Fetch all users and return them as `UnifiedUser[]` |
| `getUserById` | Fetch a single user by ID and return it as `UnifiedUser` |
| `createUser` | Accept a `UserCreateDTO`, create the user via the API, and return the created `UnifiedUser` |
| `updateUserById` | Accept a `UserUpdateDTO`, update the user via the API, and return the updated `UnifiedUser` |
| `deleteUserById` | Delete a user by ID and return `true` on success |

---

## What We're Looking For

- Correct field mapping from the API response to `UnifiedUser` — refer to the types exported by `@seatbasehq/integration-kit`
- Sensible `accountType` classification — think carefully about what each `userType` value implies
- Proper handling of API errors — these should not throw uncaught exceptions
- Auth handled correctly on every request
