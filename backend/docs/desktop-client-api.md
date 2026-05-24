# GSMFlow Desktop Client API Documentation

This document describes the API endpoints used by the GSMFlow Desktop Client.

## Authentication

### Login
- **Endpoint:** `POST /api/auth/login`
- **Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "yourpassword"
  }
  ```
- **Response (Success):**
  ```json
  {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "role": "user",
      "credit_balance": 100.00
    },
    "token": "JWT_TOKEN"
  }
  ```

## Credits

### Get Balance
- **Endpoint:** `GET /api/credits/balance`
- **Headers:**
  - `Authorization: Bearer <JWT_TOKEN>`
- **Response (Success):**
  ```json
  {
    "balance": 100.00
  }
  ```

## Secure Operations (HMAC Required)

The following endpoints require HMAC request signing for additional security.

**Headers required:**
- `Authorization: Bearer <JWT_TOKEN>`
- `x-gsmflow-hmac`: HMAC-SHA256 signature of `timestamp.JSON_BODY` using the shared HMAC secret.
- `x-gsmflow-timestamp`: Current Unix timestamp in seconds.

### Request Unlock Token
- **Endpoint:** `POST /api/gateway/unlock`
- **Body:**
  ```json
  {
    "imei": "123456789012345",
    "serialNumber": "SN12345678",
    "operation": "qualcomm_frp_bypass"
  }
  ```
- **Response (Success):**
  ```json
  {
    "token": "UNLOCK_TOKEN_HEX",
    "cost": 10
  }
  ```
- **Response (Insufficient Credits):** 402 Payment Required

### Deduct Credits (Generic)
- **Endpoint:** `POST /api/credits/deduct`
- **Body:**
  ```json
  {
    "amount": 5,
    "description": "Custom operation"
  }
  ```
- **Response (Success):**
  ```json
  {
    "balance": 95.00
  }
  ```


### Verify Unlock Token
- **Endpoint:** `POST /api/gateway/verify`
- **Headers:**
  - `Authorization: Bearer <JWT_TOKEN>`
- **Body:**
  ```json
  {
    "token": "UNLOCK_TOKEN_BASE64"
  }
  ```
- **Response (Success):**
  ```json
  {
    "valid": true,
    "data": {
      "imei": "123456789012345",
      "serialNumber": "SN12345678",
      "operation": "qualcomm_frp_bypass",
      "timestamp": 1621234567890,
      "userId": "uuid"
    }
  }
  ```

