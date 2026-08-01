# Campus BookXchange — Backend

A peer-to-peer textbook lending API for university students. Built to demonstrate schema design, database integration, RESTful CRUD, and data integrity/security practices.

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose (ODM)

## Schema Design

**User** — `name`, `email` (unique), `department`

**Book** — `title`, `author`, `isbn`, `owner` (ref → User), `isAvailable`
Compound unique index on `(owner, isbn)` prevents duplicate listings.

**BorrowRequest** — `book` (ref → Book), `borrower` (ref → User), `status`, `borrowDate`, `returnDate`
Acts as the junction table for the Book ↔ User many-to-many relationship.

### Relationships
- User → Book: one-to-many (a user owns many books)
- User ↔ Book via BorrowRequest: many-to-many (a user borrows many books, a book is borrowed by many users over time)

## Setup

```bash
npm install
cp .env.example .env   # then set MONGO_URI
npm run dev
```

Server starts on `http://localhost:5000`. Health check: `GET /health`.

## API Reference

### Users
| Method | Route | Description |
|---|---|---|
| POST | /api/users | Create a user |
| GET | /api/users | List all users |
| GET | /api/users/:id | Get a single user |
| PUT | /api/users/:id | Update a user |
| DELETE | /api/users/:id | Delete a user |
| GET | /api/users/:id/history | Books lent + books borrowed by this user |

### Books
| Method | Route | Description |
|---|---|---|
| POST | /api/books | List a new book |
| GET | /api/books | Get all books (`?available=true` to filter) |
| GET | /api/books/:id | Get a single book |
| PUT | /api/books/:id | Update a book |
| DELETE | /api/books/:id | Remove a book |

### Borrow Requests
| Method | Route | Description |
|---|---|---|
| POST | /api/borrow-requests | Request to borrow a book |
| GET | /api/borrow-requests | List requests (`?status=pending`) |
| GET | /api/borrow-requests/:id | Get a single request |
| PATCH | /api/borrow-requests/:id | Update status: `approved`, `rejected`, `returned` |

## Data Integrity & Security
- Schema-level validation: `required`, `unique`, `match` (email format), custom `returnDate > borrowDate` validator
- Business-rule checks in controllers: book must be available before a request is approved, users cannot borrow their own books
- All queries go through Mongoose's parameterized query builder — no raw string concatenation, eliminating injection risk
- Centralized error handler normalizes Mongoose `ValidationError`, `CastError`, and duplicate-key (`11000`) errors into consistent JSON responses

## Sample Request

```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Sadia", "email": "sadia@uog.edu.pk", "department": "CS"}'
```
