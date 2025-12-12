# BFF API Documentation

Complete API reference for the BFF platform.

## Base URL

```
Development: http://localhost:3001/api
Production: https://api.bff-platform.com/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format

All API responses follow this structure:

```json
{
  "status": "success" | "error",
  "data": {},
  "message": "Optional message"
}
```

## Error Codes

- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing or invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Endpoints

### Authentication

See main README.md for authentication endpoints.

### Users

#### Get User Profile
```
GET /users/profile/:userId
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "user-id",
      "firstName": "John",
      "lastName": "Doe",
      "bio": "Love hiking",
      "interests": ["Hiking", "Photography"],
      "values": ["Adventure", "Honesty"],
      "location": {
        "city": "San Francisco",
        "state": "CA",
        "country": "USA"
      }
    }
  }
}
```

### Matches

#### Get AI Matches
```
GET /matches?limit=10
```

**Query Parameters:**
- `limit` (optional): Number of matches to return (default: 10)

**Response:**
```json
{
  "status": "success",
  "data": {
    "matches": [
      {
        "user": {
          "id": "user-id",
          "firstName": "Jane",
          "lastName": "Smith",
          "interests": ["Hiking", "Travel"],
          "location": {
            "city": "San Francisco"
          }
        },
        "compatibilityScore": 85,
        "explanation": "You both share a passion for hiking and outdoor adventures..."
      }
    ]
  }
}
```

### Groups

See main README.md for group endpoints.

### Events

See main README.md for event endpoints.

### WebSocket API

#### Events

**Client to Server:**
- `send_message` - Send a message
- `typing` - Indicate user is typing
- `mark_read` - Mark messages as read

**Server to Client:**
- `new_message` - Receive a new message
- `message_sent` - Confirm message sent
- `user_typing` - User is typing indicator
- `error` - Error occurred

## Rate Limiting

API requests are rate-limited to 100 requests per 15 minutes per IP address.

## Pagination

Endpoints that return lists support pagination:

```
GET /endpoint?page=1&limit=20
```

**Response includes:**
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "pages": 5
  }
}
```
