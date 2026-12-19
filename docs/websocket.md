# WebSocket and Instant Messaging

This frontend uses Socket.IO to communicate with the StarHire backend's chat WebSocket gateway.

## Role of This Frontend

This application acts as a Socket.IO client. The backend hosts the WebSocket gateway and manages message persistence.

```text
Client Frontend ── Socket.IO ──► StarHire Backend ChatMessageGateway
                              │
                              ├── Broadcasts the message
                              └── Persists it through ChatMessageService
```

## Message Event

Messages are sent using the `sendMessage` event. The payload must match the backend's `CreateChatMessageDto`.

Example payload:

```json
{
  "chatId": 1,
  "message": "Hello!"
}
```

The backend broadcasts messages using the relevant chat ID as the event name. The frontend chat page should subscribe to the appropriate chat event and remove its listener when the page or component is unmounted.

## Implementation Notes

- Keep the Socket.IO client version compatible with the backend.
- Handle connection and disconnection states in the chat UI.
- Avoid registering duplicate listeners when navigating between chats.
- Do not expose private credentials in client-side code.
- Configure the backend CORS and WebSocket origins for deployed frontend domains.

See the backend's [WebSocket documentation](https://github.com/StarHire-x/starhire-backend/blob/main/docs/websocket.md) for the gateway implementation.
