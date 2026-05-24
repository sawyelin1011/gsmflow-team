# GSMFlow WebSocket API Documentation

The GSMFlow backend uses **Socket.io** to provide real-time updates to the web dashboard.

## Connection

- **URL:** `ws://your-backend-url` (or same as HTTP URL)
- **Authentication:** Use JWT token in the `auth` object or `Authorization` header.

### Example (Client-side):
```javascript
const socket = io('http://localhost:3000', {
  auth: {
    token: 'YOUR_JWT_TOKEN'
  }
});
```

## Rooms

Upon connection, the server automatically joins the socket to specific rooms:
- `user:<userId>`: Private room for the specific user.
- `admin-room`: Global room for users with the `admin` role.

## Events (Server -> Client)

### Operation Update
Emitted when a new device operation is logged (e.g., unlock requested).
- **Event Name:** `operation_update`
- **Target:** `user:<userId>`
- **Data:**
  ```json
  {
    "id": "uuid",
    "user_id": "uuid",
    "imei": "...",
    "serial_number": "...",
    "operation": "...",
    "status": "...",
    "created_at": "..."
  }
  ```

### Admin Operation Update
Emitted to all admins when *any* user performs an operation.
- **Event Name:** `admin_operation_update`
- **Target:** `admin-room`
- **Data:** Same as `operation_update` but includes the user's ID.

### Balance Update
Emitted when a user's credit balance changes (top-up or deduction).
- **Event Name:** `balance_update`
- **Target:** `user:<userId>`
- **Data:**
  ```json
  {
    "balance": 95.50
  }
  ```

### Subscription Update
Emitted when a user's subscription tier changes.
- **Event Name:** `subscription_update`
- **Target:** `user:<userId>`
- **Data:**
  ```json
  {
    "tier": "Pro",
    "expiresAt": "2026-06-18T14:00:00Z"
  }
  ```

