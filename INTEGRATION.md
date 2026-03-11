# 🔗 Frontend-Backend Integration Guide

## Overview

This document explains how the Zalo Frontend connects to the Zalo Backend API.

## Architecture

```
┌─────────────────────┐
│  React Frontend     │
│  (Vite + TypeScript)│
└──────────┬──────────┘
           │ HTTP/WebSocket
           ↓
┌─────────────────────────────┐
│  Spring Boot Backend        │
│  (Java 17+ / Spring Boot 3) │
│  Port: 8080                 │
└─────────────────────────────┘
           │
           ↓
┌─────────────────────┐
│  MySQL Database     │
│  Keycloak Auth      │
└─────────────────────┘
```

## Backend Requirements

Before running the frontend, ensure:

1. **Backend is running on port 8080**

    ```bash
    cd zalo-fullstack-app/backend
    mvn spring-boot:run
    ```

2. **Database is configured**
    - MySQL running
    - Database: `zalo_clone`
    - User: `m0tnamk09` (default)

3. **Keycloak (if authentication required)**
    - OAuth2 configured
    - Realm: configured in backend

## Frontend Configuration

### Environment Setup

Create `.env.local` in project root:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080
```

### API Base URL

All API calls are prefixed with `/api/v1`. Example:

- `GET /user` → `http://localhost:8080/api/v1/user`
- `POST /message` → `http://localhost:8080/api/v1/message`

## API Endpoints Summary

### User Management

| Method | Endpoint                   | Auth | Description          |
| ------ | -------------------------- | ---- | -------------------- |
| GET    | `/user`                    | ✅   | List all users       |
| GET    | `/user/me`                 | ✅   | Current user profile |
| GET    | `/user/search?keyword=...` | ✅   | Search users         |

### Chat Management

| Method | Endpoint               | Auth | Description      |
| ------ | ---------------------- | ---- | ---------------- |
| GET    | `/chat`                | ✅   | Get all chats    |
| GET    | `/chat/{id}`           | ✅   | Get chat details |
| POST   | `/chat/start/{userId}` | ✅   | Start/get chat   |
| GET    | `/chat/{id}/messages`  | ✅   | List messages    |
| POST   | `/chat/{id}/read`      | ✅   | Mark as read     |

### Messaging

| Method | Endpoint                         | Auth | Description              |
| ------ | -------------------------------- | ---- | ------------------------ |
| POST   | `/message`                       | ✅   | Send message             |
| POST   | `/message/upload-media/{chatId}` | ✅   | Upload media             |
| PATCH  | `/message/seen/{chatId}`         | ✅   | Mark seen                |
| GET    | `/message/chat/{chatId}`         | ✅   | Get messages (paginated) |

## Authentication Flow

### Token Management

1. **Login** (Keycloak/OAuth2)
    - User logs in via authentication service
    - Backend returns JWT token

2. **Token Storage**
    - Stored in:
        - Browser cookies (7 days expiry)
        - localStorage as backup

3. **Token Usage**
    - Automatically added to all requests

    ```
    Authorization: Bearer <JWT_TOKEN>
    ```

4. **Token Refresh**
    - Handled by Keycloak
    - Automatic token rotation on expiry

5. **Logout**
    - Clear tokens
    - Redirect to login

### Interceptors

The Axios instance (`src/utils/axiosInstance.ts`) handles:

- ✅ Adding auth token to requests
- ✅ Handling 401 Unauthorized
- ✅ Clearing tokens on authentication failure
- ✅ Redirecting to login on expiry

## WebSocket Configuration

### Connection Setup

```javascript
// In future implementation
const socket = new SockJS("ws://localhost:8080/ws");
const stompClient = Stomp.over(socket);

// Connect with JWT token
stompClient.connect({ Authorization: "Bearer " + token }, onConnect, onError);
```

### STOMP Endpoints

- **Subscribe:**
    - `/topic/public` - Broadcast messages
    - `/user/{userId}/queue/messages` - Personal messages

- **Send:**
    - `/app/chat` - Send chat message

## CORS Configuration

Backend allows requests from:

- `http://localhost:4200`
- `http://localhost:3000`
- `http://localhost:5173` (Vite default)
- `capacitor://localhost`

If you change the frontend port, update:

1. Backend CORS config
2. Frontend API URL in `.env.local`

## Error Handling

### Common Error Codes

| Code | Cause        | Solution                 |
| ---- | ------------ | ------------------------ |
| 400  | Bad Request  | Check request format     |
| 401  | Unauthorized | Re-login, check token    |
| 403  | Forbidden    | Insufficient permissions |
| 404  | Not Found    | Check endpoint URL       |
| 500  | Server Error | Check backend logs       |

### Debugging

1. **Check Network Tab** (Browser DevTools)
    - Verify requests to backend
    - Check response status and headers
    - Inspect Authorization header

2. **Console Logs**
    - API calls logged in development
    - Check for error messages

3. **Backend Logs**
    ```bash
    # Check Spring Boot logs
    tail -f zalo-fullstack-app/backend/logs/*.log
    ```

## Performance Optimization

### Pagination

Messages are paginated by default:

```
GET /message/chat/{chatId}?page=0&size=30
```

### Caching

- User list cached in state
- Chat list cached in state
- Media URLs cached

## Security Considerations

1. ✅ JWT tokens used for authentication
2. ✅ CORS properly configured
3. ✅ Tokens stored securely (cookies + localStorage)
4. ✅ Automatic token refresh
5. ✅ XSS protection via escaped content
6. ✅ CSRF tokens (if needed)

## Testing Integration

### Manual Testing

1. **Start Backend**

    ```bash
    cd zalo-fullstack-app/backend
    mvn spring-boot:run
    ```

2. **Start Frontend**

    ```bash
    npm run dev
    ```

3. **Test in Browser**
    - Open `http://localhost:5173`
    - Login
    - Navigate to Dashboard
    - See users and chats loading

### API Testing with Postman

Import the backend API documentation:

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI: `http://localhost:8080/v3/api-docs`

## Deployment

### Development

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8080`

### Production

- Update `VITE_API_BASE_URL` to production backend URL
- Update `VITE_WS_URL` to production WebSocket URL
- Run `npm run build`
- Deploy `dist/` folder

## Troubleshooting

### "Cannot GET /api/v1/..."

- Ensure backend is running
- Check `VITE_API_BASE_URL` in `.env.local`
- Verify API endpoint exists

### "401 Unauthorized"

- Token may be expired
- Re-login required
- Check localStorage for `auth_token`

### CORS Error

- Backend CORS config needs update
- Add frontend URL to allowed origins
- Restart backend

### WebSocket Connection Failed

- Check WebSocket URL in `.env.local`
- Ensure backend supports WebSocket
- Check firewall settings

## Additional Resources

- [Backend Documentation](../../backend/README.md)
- [Frontend README](./README.md)
- [API Endpoints Details](./QUICKSTART.md)
- [React Router Setup](https://reactrouter.com/)
- [Zustand State Management](https://zustand-demo.vercel.app/)
- [Axios Documentation](https://axios-http.com/)

## Support

For integration issues:

1. Check this guide
2. Review browser console errors
3. Check backend logs
4. Verify network connectivity
5. Test API with Postman
