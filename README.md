# Collaborative Knowledge Board API

A RESTful API for a collaborative knowledge board application, built with Node.js, Express, Sequelize, and MySQL. This API allows users to register, authenticate, and manage boards, columns, and cards.

## Features
- User registration, login, logout, and token refresh
- JWT-based authentication and route protection
- CRUD operations for boards, columns, and cards
- Rate limiting and security middleware
- MySQL database integration via Sequelize ORM

## Technologies Used

- Node.js
- Express.js
- Sequelize ORM
- MySQL
- JWT (JSON Web Tokens)
- dotenv
- Helmet, CORS, express-rate-limit

## Getting Started

### Installation
1. **Clone the repository:**
   ```
   git clone <https://github.com/EchannyE/collaborative-knoledge-board-API.git>
   cd collaborative knoledge board API
   ```
2. **Install dependencies:**
   ```
   npm install
   ```
3. **Configure environment variables:**
   - Create a `.env` file in the project root:
     ```
     PORT=8080
     DB_NAME=
     DB_USER=
     DB_PASSWORD=
     DB_HOST=
     DB_PORT=
     secretKey=
     accessTokenSecret=
     refreshTokenSecret=
     ```
   - Replace values as needed.
4. **Create the MySQL database:**
   - Log in to MySQL and run:
     ```
     CREATE DATABASE `collaborative tool`;
     ```

### Running the Server
```
npm run dev
```
The server will start on the port 8080.


## API Documentation (Swagger UI)

Interactive API docs are available via Swagger UI.

### Setup
1. Install dependencies:
   ```
   npm install swagger-ui-express swagger-jsdoc
   ```

3. Start your server and visit:

   http://localhost:8080/api-docs
   ```
   to view and test the API documentation.

---

## API Endpoints

All endpoints are prefixed with `/api`.

### Auth
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive tokens
- `POST /api/auth/refresh` — Refresh access token
- `POST /api/auth/logout` — Logout (requires authentication)

### Boards
- `GET /api/boards` — Get all boards (auth required)
- `POST /api/boards` — Create a board (auth required)
- `GET /api/boards/:id` — Get a board by ID (auth required)
- `PUT /api/boards/:id` — Update a board (auth required)
- `DELETE /api/boards/:id` — Delete a board (auth required)

### Columns
- `POST /api/boards/:boardId/columns` — Create a column (auth required)
- `PUT /api/columns/:id` — Update a column (auth required)
- `DELETE /api/columns/:id` — Delete a column (auth required)

### Cards
- `POST /api/columns/:columnId/cards` — Create a card (auth required)
- `GET /api/cards/:id` — Get a card by ID (auth required)
- `PUT /api/cards/:id` — Update a card (auth required)
- `DELETE /api/cards/:id` — Delete a card (auth required)
- `POST /api/cards/:id/assign` — Assign a card (auth required)
- `POST /api/cards/:id/due-date` — Set card due date (auth required)

