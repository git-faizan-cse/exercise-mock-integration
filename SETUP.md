# Setup

## Requirements

- Node.js 18+
- npm

## Integration Kit

`@seatbasehq/integration-kit` is an internal package provided separately as a zip. To install it:

```bash
# Unzip the package
unzip integration-kit.zip -d integration-kit

# Link it globally
cd integration-kit
npm link

# In your integration project, link it
cd integration
npm link @seatbasehq/integration-kit
```

## Running the API

```bash
npm install
npm start
```

The API runs on `http://localhost:3001`.

See [API.md](./API.md) for endpoint reference, request/response shapes, and authentication details.
