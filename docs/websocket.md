# StarHire WebSocket and Instant Messaging

The client frontend uses Socket.IO as a client for real-time instant messaging.

## Role of This Frontend

This application is not the WebSocket server. It connects to the backend's `ChatMessageGateway` and:

- Opens a Socket.IO connection when the chat page loads.
- Loads existing conversation history through HTTP APIs.
- Emits new messages through the `sendMessage` event.
- Listens for new messages using the selected chat ID as the event name.
- Updates the chat interface when a message is received.
- Closes the socket when the chat page is unmounted.

## Message Flow

```text
Client Frontend
    │
    ├── HTTP API ─────► Load existing chat history
    │
    └── Socket.IO ────► Send and receive new messages
                              │
                              ▼
                    Backend ChatMessageGateway
                              │
                    ChatMessageService and MySQL
```

## Connecting to the Backend

The chat page creates the connection using:

```js
const socket = io(process.env.NEXT_PUBLIC_BASE_URL);
```

The `NEXT_PUBLIC_BASE_URL` value must point to the running StarHire backend.

## Sending a Message

Messages are emitted through `sendMessage`:

```js
socket.emit("sendMessage", {
  userId: currentUserId,
  chatId: currentChat.chatId,
  message: messageInputValue,
  timestamp: new Date(),
  isImportant: isImportant,
  fileURL: fileURL
});
```

The backend receives the payload, broadcasts it, and saves it to the database.

## Receiving a Message

The frontend listens to the event named after the selected chat ID:

```js
socket.on(String(chatId), (message) => {
  receiveMessage(message);
});
```

When a message arrives, the chat page adds it to the visible conversation. Existing messages are retrieved separately using the HTTP chat API.

## Attachments and Important Messages

Before sending a message with an attachment, the frontend uploads the file through the upload API and places the returned URL in `fileURL`.

The `isImportant` flag allows the UI to mark a message as important or send it as a notification-style message.

## Important Limitation

The backend currently broadcasts messages with `server.emit()`, which sends the event to all connected Socket.IO clients. The frontend listens only to the selected chat event, but the server does not currently enforce conversation-level delivery.

A future improvement would be to authenticate the socket and use Socket.IO rooms for each chat.

## Cleanup

When changing chats, remove the listener for the previous chat before subscribing to the new chat. When leaving the chat page, close the Socket.IO connection to avoid duplicate listeners and unnecessary connections.

See the [backend WebSocket documentation](https://github.com/StarHire-x/starhire-backend/blob/main/docs/websocket.md) for the gateway implementation.
