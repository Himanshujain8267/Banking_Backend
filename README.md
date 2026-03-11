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
