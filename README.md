# Todo App Backend

A robust RESTful API for a Todo Application built with Node.js, Express, and MongoDB. This backend provides complete user authentication and task management capabilities with advanced features like filtering, sorting, and pagination.

## 🚀 Features

- **User Authentication**: Secure register and login system using JWT and BcryptJS.
- **Task Management**: Full CRUD (Create, Read, Update, Delete) operations for todos.
- **Advanced Filtering**: Filter todos by completion status (`true`/`false`) and due date.
- **Smart Sorting**: Sort todos by various fields (default: newest first).
- **Pagination**: Efficiently handle large lists of todos with customisable page limits.
- **Global Error Handling**: Centralized middleware for consistent error responses.
- **Security**: CORS enabled and protected routes.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Security**: JSON Web Tokens (JWT), BcryptJS
- **Development**: Nodemon, Dotenv

## 📂 Project Structure

```text
main/
├── controllers/    # Request handlers for auth and todos
├── middleware/     # Custom auth and error handling middleware
├── models/         # Mongoose schemas (User, Todo)
├── Routes/         # Express route definitions
├── app.js          # Entry point
└── package.json    # Project dependencies and scripts
```

## ⚙️ Environment Variables

Create a `.env` file in the `main` directory and add the following:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## 🚦 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Login and get JWT token | No |
| `GET` | `/api/auth/me` | Get current user details | Yes |

### Todos
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/todos` | Create a new todo | Yes |
| `GET` | `/api/todos` | List all todos (supports query params) | Yes |
| `GET` | `/api/todos/:id` | Get a specific todo by ID | Yes |
| `PUT` | `/api/todos/:id` | Update a todo | Yes |
| `DELETE` | `/api/todos/:id` | Delete a todo | Yes |

#### Query Parameters for `GET /api/todos`:
- `completed`: `true` or `false`
- `dueDate`: Filter by specific date
- `sort`: Field to sort by (e.g., `priority`, `-createdAt`)
- `page`: Page number for pagination
- `limit`: Items per page

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd "2. Todo app/main"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**:
   Create a `.env` file as shown in the [Environment Variables](#-environment-variables) section.

4. **Run the server**:
   - Development mode: `npm run dev`
   - Production mode: `npm start`
