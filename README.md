# Banking Backend API

A Node.js and Express banking API backed by MongoDB and Mongoose. It supports user authentication, account creation and balance checks, regular account-to-account transfers, and system-user initial funding.

## Requirements

- Node.js 18+
- MongoDB
- Gmail OAuth2 credentials for email notifications

## Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/banking_backend
JWT_SECRET=replace-with-a-long-random-secret
EMAIL_USER=your-email@example.com
CLIENT_ID=your-google-oauth-client-id
CLIENT_SECRET=your-google-oauth-client-secret
REFRESH_TOKEN=your-google-oauth-refresh-token
```

Start the API:

```bash
npm run dev
```

For production-style startup:

```bash
npm start
```

The server listens on `http://localhost:3000`.

## Authentication

Registering or logging in returns a JWT and also sets a `token` HTTP cookie. Send that cookie with protected requests. Logging out blacklists the token and clears the cookie.

The system funding route additionally requires a user whose `systemUser` property is `true`.

All request bodies must be JSON:

```http
Content-Type: application/json
```

## Routes

### Health and welcome

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/` | None | Returns the API welcome message. |

### Authentication

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | None | Creates a user, logs the user in, and sends a registration email. |
| `POST` | `/api/auth/login` | None | Authenticates a user and returns a JWT. |
| `POST` | `/api/auth/logout` | Cookie optional | Blacklists the current token and clears the auth cookie. |

#### Register

```http
POST /api/auth/register
```

```json
{
  "email": "customer@example.com",
  "password": "password123",
  "name": "Customer Name"
}
```

Password must contain at least 6 characters. A successful response has status `201` and returns `user` and `token`.

#### Login

```http
POST /api/auth/login
```

```json
{
  "email": "customer@example.com",
  "password": "password123"
}
```

A successful response has status `200` and returns `user` and `token`.

#### Logout

```http
POST /api/auth/logout
```

A successful response has status `200`:

```json
{
  "message": "User logged out successfully"
}
```

### Accounts

These routes require the authenticated user's `token` cookie.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/accounts` | Creates a new active INR account for the logged-in user. |
| `GET` | `/api/accounts` | Returns all accounts owned by the logged-in user. |
| `GET` | `/api/accounts/balance/:accountId` | Returns the calculated ledger balance for one owned account. |

#### Create account

```http
POST /api/accounts
```

No request body is required.

#### Get accounts

```http
GET /api/accounts
```

A successful response has status `200`:

```json
{
  "accounts": []
}
```

#### Get account balance

```http
GET /api/accounts/balance/ACCOUNT_ID
```

A successful response has status `200`:

```json
{
  "accountId": "ACCOUNT_ID",
  "balance": 0
}
```

Returns `404` when the account does not exist or is not owned by the authenticated user.

### Transactions

Transactions require the authenticated user's `token` cookie. Every transaction requires a unique `idempotencyKey` so a retried request does not process the same transfer twice.

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/transactions` | Authenticated user | Transfers funds between two active accounts. |
| `POST` | `/api/transactions/system/initial-funds` | System user | Credits initial funds to an account. |

#### Create account-to-account transaction

```http
POST /api/transactions
```

```json
{
  "fromAccount": "SOURCE_ACCOUNT_ID",
  "toAccount": "DESTINATION_ACCOUNT_ID",
  "amount": 1000,
  "idempotencyKey": "transfer-2026-0001"
}
```

The source account must have sufficient balance and both accounts must be `ACTIVE`.

Successful response status: `201`.

If the same idempotency key is reused, the API returns the existing transaction status instead of creating another transfer. A completed duplicate returns status `200` with the existing transaction.

#### Create initial funds transaction

This endpoint is intended for system users.

```http
POST /api/transactions/system/initial-funds
```

```json
{
  "toAccount": "DESTINATION_ACCOUNT_ID",
  "amount": 5000,
  "idempotencyKey": "initial-funds-2026-0001"
}
```

Successful response status: `201`.

## Common errors

| Status | Meaning |
| --- | --- |
| `400` | Missing or invalid request data, inactive accounts, insufficient balance, or transaction processing issue. |
| `401` | Missing, invalid, expired, or blacklisted authentication token. |
| `403` | Authenticated user is not a system user. |
| `404` | Account was not found for the authenticated user. |
| `422` | Registration email is already in use. |

## Data behavior

- Passwords are hashed before being stored.
- Account balances are calculated from immutable ledger entries: credits increase balance and debits decrease it.
- New accounts default to `ACTIVE` status and `INR` currency.
- Successful transfers create a debit and credit ledger entry and mark the transaction `COMPLETED`.
- Registration and successful transfer operations attempt to send email notifications.

## Project structure

```text
server.js                 Application entry point
src/app.js                Express application and route mounting
src/config/db.js          MongoDB connection
src/controllers/          Request handlers
src/middleware/           Authentication middleware
src/models/               Mongoose models
src/routes/               API route definitions
src/services/             Email notification service
```

## Banking Ledger Backend API

A secure **Node.js + Express banking ledger backend** that supports user authentication, account creation, balance tracking, and ledger-based money transfers between accounts. The system initializes new accounts with funds through a **system-controlled account**, records all transactions in a ledger, and sends **email notifications on user registration**.

This project demonstrates how to build a **secure financial backend service** using REST APIs, authentication, and transaction management.

---

## Features

- User Registration with email notification
- Secure Login & Logout using JWT authentication
- Password hashing using bcrypt
- Create and manage bank accounts
- Fetch account balance
- Transfer money between accounts
- System initial funding for new accounts
- Ledger-based transaction tracking
- Idempotent transactions to prevent duplicate transfers
- RESTful API architecture

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Nodemailer
- dotenv

---

## Project Structure

```markdown
BANKING_BACKEND
│
├── src
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── account.controllers.js
│   │   ├── auth.controllers.js
│   │   └── transaction.controllers.js
│   │
│   ├── middleware
│   │   └── auth.middleware.js
│   │
│   ├── models
│   │   ├── account.model.js
│   │   ├── user.model.js
│   │   ├── ledger.model.js
│   │   ├── transaction.model.js
│   │   └── blacklist.model.js
│   │
│   ├── routes
│   │   ├── auth.routes.js
│   │   ├── account.routes.js
│   │   └── transaction.routes.js
│   │
│   ├── services
│   │   └── email.service.js
│   │
│   └── app.js
│
├── server.js
├── package.json
├── .env
└── .gitignore
```

---

## Installation

Clone the repository

```markdown
git clone https://github.com/yourusername/banking-ledger-backend.git
```

Move into project directory

```markdown
cd banking-ledger-backend
```

Install dependencies

```markdown
npm install
```

Run the server

```markdown
npm start
```

Development mode

```markdown
npm run dev
```

---

## Environment Variables

Create a `.env` file in the root directory.

```markdown
PORT=3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email

CLIENT_ID=your_google_client_id
CLIENT_SECRET=your_google_client_secret
REFRESH_TOKEN=your_refresh_token
```

---

## API Endpoints

## Authentication

Register User

```markdown
POST /api/auth/register
```

Example Request

```markdown
{
 "email": "user@email.com",
 "password": "password123",
 "name": "User"
}
```

Login

```markdown
POST /api/auth/login
```

Logout

```markdown
POST /api/auth/logout
```

---

## Account APIs

Create Account

```markdown
POST /api/accounts
```

Get All Accounts

```markdown
GET /api/accounts
```

Get Account Balance

```markdown
GET /api/accounts/balance/:accountId
```

---

## Transaction APIs

System Initial Funding

Used by the system to provide initial balance.

```markdown
POST /api/transactions/system/initial-fund
```

Example

```markdown
{
 "toAccount": "account_id",
 "amount": 10000,
 "idempotencyKey": "unique_key"
}
```

---

Transfer Money

```markdown
POST /api/transactions
```

Example

```markdown
{
 "fromAccount": "account_id",
 "toAccount": "account_id",
 "amount": 2000,
 "idempotencyKey": "unique_key"
}
```

---

## Security

- Password hashing with bcrypt
- JWT authentication
- Protected routes with middleware
- Idempotency keys prevent duplicate transactions
- Token blacklist for logout security

---

## Future Improvements

- Transaction history API
- Rate limiting
- Role based access control
- Docker deployment
- API documentation using Swagger
- Unit testing

---

## Author

Himanshu Jain

---

## License

This project is licensed under the ISC License.

If you want, I can also give you **one more improved README that looks like a professional GitHub project (with badges, API tables, and diagrams)** which will make your project look **much stronger on GitHub**.
