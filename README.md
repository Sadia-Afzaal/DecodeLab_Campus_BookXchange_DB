# Campus BookXchange — Backend API

A peer-to-peer textbook lending API for university students. Built to demonstrate **database integration, schema design, RESTful CRUD operations, and data security practices**.

## 🛠️ Tech Stack
- Node.js + Express
- MongoDB + Mongoose (ODM)
- CORS, Morgan, Dotenv

## 🗄️ Schema Design

**User** — `name`, `email` (unique), `department`  
**Book** — `title`, `author`, `isbn`, `owner` (ref: User), `isAvailable`  
**BorrowRequest** — `book` (ref: Book), `borrower` (ref: User), `status`, `borrowDate`, `returnDate`

### Relationships
- User → Book: One-to-Many
- User ↔ Book via BorrowRequest: Many-to-Many

## 🚀 Setup Instructions

# 1. Clone the repository
git clone https://github.com/Sadia-Afzaal/DecodeLab_Campus_BookXchange_DB.git

cd campus-bookxchange

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env
# Add your MongoDB URI in .env

# 4. Start the server
npm run dev

Server runs on: `http://localhost:5000`  
Health check: `GET /health` → `{"status":"ok"}`

## 🔐 Environment Variables (.env)

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/campus-bookxchange
NODE_ENV=development

## 📬 Postman Collection

Import `postman-collection/Campus-BookXchange-Postman-Collection.json` into Postman to test all endpoints.

## 📋 API Reference

### Users
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/users` | Create user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get single user |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |
| GET | `/api/users/:id/history` | Get borrow history |

### Books
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/books` | Create book |
| GET | `/api/books` | Get all books |
| GET | `/api/books?available=true` | Get available books |
| GET | `/api/books/:id` | Get single book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

### Borrow Requests
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/borrow-requests` | Create request |
| GET | `/api/borrow-requests` | Get all requests |
| GET | `/api/borrow-requests?status=pending` | Get pending |
| GET | `/api/borrow-requests/:id` | Get single request |
| PATCH | `/api/borrow-requests/:id` | Update status |

## 🔒 Data Integrity & Security

- Schema-level validations: `required`, `unique`, email `match`, custom `returnDate > borrowDate`
- Business rules: Book must be available, users can't borrow own books
- **SQL Injection protection:** All queries use Mongoose parameterized queries (no raw string concatenation)
- Centralized error handler for `ValidationError`, `CastError`, duplicate-key errors

## 💻 Sample Request

curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Sadia", "email": "sadia@uog.edu.pk", "department": "CS"}'

## 👩‍💻 Author

**Sadia Afzaal** — Full Stack Developer Trainee @ DecodeLabs (Batch 2026)
