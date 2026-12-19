# StarHire Frontend Client

The StarHire client-facing web application for job seekers, recruiters, and other platform users.

This project is built with Next.js and communicates with the StarHire NestJS backend through HTTP APIs and Socket.IO for real-time features such as chat.

## Tech Stack

- Next.js 13
- React 18
- JavaScript
- PrimeReact and PrimeFlex
- Socket.IO Client
- NextAuth
- FullCalendar
- Chart.js
- Typeform Embed
- Chat UI Kit

## Prerequisites

- Node.js
- npm
- A running instance of the [StarHire backend](https://github.com/StarHire-x/starhire-backend)

## Installation

```bash
git clone https://github.com/StarHire-x/starhire-frontend-client.git
cd starhire-frontend-client
npm install
```

## Running the Application

Start the development server:

```bash
npm run dev
```

The client application runs at:

```text
http://localhost:3001
```

Other available commands:

```bash
# Build the application
npm run build

# Start the production build
npm run start

# Run linting
npm run lint
```

## Backend Connection

The client application connects to the StarHire backend for authentication, job listings, applications, profiles, messaging, events, payments, and other platform features.

Run the backend locally at:

```text
http://localhost:8080
```

Configure the API and WebSocket URLs according to the environment used by the application. Do not commit credentials or private configuration values to the repository.

## WebSocket Communication

Real-time features use Socket.IO. The client establishes a WebSocket connection with the NestJS backend and uses it for real-time communication, including chat-related functionality.

```text
Frontend Client
      │
      ├── HTTP/REST ───────► NestJS Backend API
      │
      └── Socket.IO ───────► WebSocket Gateway
```

The Socket.IO client and server should use compatible versions.

## Main Features

- User authentication
- Job search and job listings
- Job applications
- Job seeker profiles
- Recruiter and company interactions
- Job preferences and experience
- Chat and real-time messaging
- Events and event registration
- Forums
- Document and resume features
- Reviews and payments

## Project Structure

The application follows the Next.js application structure. User-facing pages and components are located under the project source directories.

Refer to the repository source code for the latest route, component, and feature organization.

## Deployment

Build the application before deployment:

```bash
npm run build
npm run start
```

Ensure that the deployed frontend can reach the deployed backend through both HTTP and Socket.IO connections. Configure the backend CORS settings to allow the deployed client origin.

## Related Repository

- [StarHire Backend](https://github.com/StarHire-x/starhire-backend)


## Documentation

- [Frontend architecture](./docs/architecture.md)
- [WebSocket and instant messaging](./docs/websocket.md)
- [StarHire backend](https://github.com/StarHire-x/starhire-backend)
