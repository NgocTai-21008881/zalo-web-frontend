# Zalo Clone - Frontend

A modern real-time chat application frontend built with React, TypeScript, and Vite.

## Features

✨ **Core Features:**

- 💬 Real-time messaging with WebSocket
- 👥 User search and friend management
- 📱 Message status tracking (sent, delivered, seen)
- 🎬 Media sharing (images, videos)
- 🟢 User online status
- 🎨 Modern React UI with TypeScript

## Tech Stack

- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **State Management:** Zustand
- **HTTP Client:** Axios
- **Routing:** React Router v6
- **Styling:** CSS in Components

## Project Structure

```
zalo-frontend/
├── src/
│   ├── apis/              # API endpoints and functions
│   ├── components/        # Reusable React components
│   ├── constants/         # Configuration constants
│   ├── pages/             # Page components
│   ├── stores/            # Zustand state stores
│   ├── types/             # TypeScript type definitions
│   ├── utils/             # Utility functions
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # React entry point
│   └── index.css          # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── index.html
```

## Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Create `.env` file in root directory:**

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_WS_URL=ws://localhost:8080
```

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## API Endpoints

The frontend connects to backend API at `http://localhost:8080/api/v1`

**Available Endpoints:**

- `GET /user` - List all users
- `GET /user/me` - Get current user
- `GET /user/search?keyword=...` - Search users
- `GET /chat` - Get all chats
- `GET /chat/{id}` - Get chat details
- `POST /chat/start/{userId}` - Start chat
- `GET /chat/{id}/messages` - Get messages
- `POST /message` - Send message
- `POST /message/upload-media/{chatId}` - Upload media

## WebSocket

WebSocket connection for real-time features:

- **URL:** `ws://localhost:8080/ws`
- **STOMP Endpoints:**
    - `/app/...` - Send messages
    - `/topic/...` - Subscribe to broadcasts
    - `/queue/...` - Personal messages

## Authentication

Uses JWT Bearer tokens for authentication. Token is stored in cookies and localStorage.

**Required headers:**

```
Authorization: Bearer <JWT_TOKEN>
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Push to the branch
4. Create a Pull Request

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
