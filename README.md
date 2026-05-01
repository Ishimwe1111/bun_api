// IKAYI API

IKAYI API is a lightweight loan and lending management backend built with Bun and JavaScript. It is designed as an MVP (Minimum Viable Product) to handle core financial platform operations such as user management, organizations, loan offers, borrower applications, and messaging.

The project uses an in-memory database, making it fast and simple for development, testing, and learning backend API architecture.

---

// Core Features

* User registration and role management
* Organization and member management
* Loan offer creation and filtering
* Borrower loan applications
* Internal messaging system
* Dashboard statistics
* RESTful JSON API
* Fast Bun runtime
* CORS support for frontend integration

---

// Tech Stack

* **Runtime:** Bun
* **Language:** JavaScript (ES6+)
* **Architecture:** REST API
* **Database:** In-Memory Data Storage

---

// Project Files

```bash
IKAYI/
├── new-api.js
├── server.js
├── route.js
└── README.md
```

// File Description

* `new-api.js` → Main API and routes
* `server.js` → Basic Bun server example
* `route.js` → Route testing examples
* `README.md` → Project documentation

---

// Getting Started

Run the API server:

```bash
bun new-api.js
```

Server URL:

```bash
http://localhost:3000
```

---
// Main API Modules

* Users
* Organizations
* Profiles
* Loan Offers
* Applications
* Messages
* Statistics

---

//Example API Request

//Create User

```http
POST /users/register
```

// Request Body

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+250788000000",
  "password": "123456",
  "role": "borrower"
}
```

---

//Development Goals

Future improvements planned for the project:

* JWT Authentication
* Persistent Database Support
* Password Hashing
* Better Error Handling
* Input Validation
* Full CRUD Operations
* Swagger Documentation
* Docker Support

---
//Project Purpose

IKAYI API is ideal for:

* Learning backend development
* Building fintech MVPs
* Practicing REST API development
* Exploring the Bun runtime
* Rapid prototyping

---

// Summary

IKAYI API demonstrates how a simple lending platform backend can be built using modern JavaScript tools. The project focuses on simplicity, modular API design, and fast development while remaining easy to extend into a production-ready system.

---

**Version:** 1.0 MVP
**Built With:** Bun + JavaScript
**Updated:** May 1, 2026
"# bun_api" 
