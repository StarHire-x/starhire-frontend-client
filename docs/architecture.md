# Client Frontend Architecture

The StarHire client frontend is a Next.js application for platform users such as job seekers, recruiters, and companies.

## Responsibilities

- Render user-facing pages and components
- Handle user interactions and form submissions
- Communicate with the backend through HTTP APIs
- Establish Socket.IO connections for real-time chat
- Display job, application, profile, event, forum, and payment data

## Application Flow

```text
User Browser
    │
    ├── Next.js Client Application
    │       ├── HTTP requests ─────► StarHire Backend API
    │       └── Socket.IO ──────────► Chat WebSocket Gateway
    │
    └── Renders user-facing features
```

The backend remains responsible for business logic, authentication, persistence, and integrations with services such as MySQL, AWS S3, Stripe, Twilio, and email.

## Related Documentation

- [WebSocket and instant messaging](./websocket.md)
- [StarHire backend](https://github.com/StarHire-x/starhire-backend)
