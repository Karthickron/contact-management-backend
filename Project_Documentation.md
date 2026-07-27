

# Contact Manager Application

## Backend Development Documentation

### Tech Stack

* Frontend: React.js, Tailwind CSS
* Backend: Node.js, Express.js
* Database: MongoDB
* ODM: Mongoose
* Authentication: JWT (JSON Web Token)
* Password Encryption: bcryptjs
* File Upload: Multer (to be implemented)
* Environment Variables: dotenv
* API Testing: Postman

---

# Phase 1 - Project Setup

## Backend Project Initialization

### Completed Tasks

* Initialized backend project using `npm init`
* Installed required dependencies
* Installed development dependency (`nodemon`)
* Created `.gitignore`
* Configured environment variables using `.env`
* Created a basic Express server
* Verified server execution using Postman

### Dependencies Installed

```bash
npm install express mongoose dotenv bcryptjs jsonwebtoken cors multer
```

Development Dependency

```bash
npm install --save-dev nodemon
```

---

# Phase 2 - Project Structure

Created a modular folder structure.

```text
Backend/
│
├── config/
│    └── db.js
│
├── controllers/
│    └── auth.controller.js
│
├── middleware/
│    └── auth.middleware.js
│
├── models/
│    └── User.js
│
├── routes/
│    └── auth.routes.js
│
├── node_modules/
│
├── .env
├── .gitignore
├── index.js
├── package.json
```

---

# Phase 3 - Database Configuration

## MongoDB Connection

### Completed Tasks

* Installed MongoDB Community Server
* Connected MongoDB using Mongoose
* Created `connectDB()` function
* Connected database before starting Express server
* Successfully connected to

```text
contact_manager
```

database.

---

# Phase 4 - User Model

Created User Schema.

### Fields

| Field        | Type   | Validation            |
| ------------ | ------ | --------------------- |
| name         | String | Required              |
| email        | String | Required, Unique      |
| password     | String | Required              |
| profileImage | String | Optional              |
| timestamps   | Auto   | CreatedAt & UpdatedAt |

### Concepts Learned

* Mongoose Schema
* Mongoose Model
* Validation
* Unique Constraints
* Timestamps

---

# Phase 5 - Authentication Routes

Created authentication routes.

### APIs

| Method | Endpoint           | Description          |
| ------ | ------------------ | -------------------- |
| POST   | /api/auth/register | Register User        |
| POST   | /api/auth/login    | Login User           |
| GET    | /api/auth/profile  | Protected Test Route |

---

# Phase 6 - User Registration API

Implemented complete registration functionality.

### Workflow

1. Receive request body
2. Validate required fields
3. Check duplicate email
4. Hash password using bcrypt
5. Save user to MongoDB
6. Generate JWT Token
7. Return success response

### Packages Used

* bcryptjs
* jsonwebtoken

### HTTP Status Codes

| Code | Meaning              |
| ---- | -------------------- |
| 201  | User Created         |
| 400  | Validation Error     |
| 409  | Email Already Exists |
| 500  | Server Error         |

---

# Phase 7 - User Login API

Implemented login functionality.

### Workflow

1. Receive email and password
2. Validate input
3. Find user by email
4. Compare password using bcrypt.compare()
5. Generate JWT Token
6. Return authenticated user

### Concepts Learned

* Password Verification
* JWT Generation
* Authentication Flow

---

# Phase 8 - Authentication Middleware

Created JWT Authentication Middleware.

### Responsibilities

* Read Authorization Header
* Check Token Availability
* Extract JWT
* Verify Token
* Decode User Information
* Store User Data in req.user
* Continue Request using next()

### Authentication Flow

```text
Client Request
      │
      ▼
Authorization Header
      │
      ▼
Extract JWT
      │
      ▼
Verify JWT
      │
      ▼
Store User in req.user
      │
      ▼
Controller
```

---

# Phase 9 - Protected Route

Created a protected test route.

```http
GET /api/auth/profile
```

### Tested Scenarios

✅ Valid JWT

✅ Invalid JWT

✅ Missing JWT

### Responses

| Scenario      | Status |
| ------------- | ------ |
| Valid Token   | 200    |
| Invalid Token | 401    |
| No Token      | 401    |

---

# Postman Testing

Completed testing for:

### Register

* Valid Registration
* Duplicate Email
* Missing Fields

### Login

* Valid Login
* Invalid Password
* Invalid Email
* Missing Credentials

### Middleware

* Valid Token
* Invalid Token
* Missing Token

---

# Bugs Encountered & Fixes

| Issue                                       | Solution                                             |
| ------------------------------------------- | ---------------------------------------------------- |
| MongoDB Connection Refused                  | Started MongoDB service                              |
| User.findOne is not a function              | Fixed model import/export                            |
| return on separate line                     | JavaScript Automatic Semicolon Insertion (ASI) issue |
| auth is not defined                         | Imported middleware correctly                        |
| Cannot read properties of undefined (split) | Checked Authorization header before splitting        |
| No response in Postman                      | Fixed misplaced `return` statement                   |

---

# JavaScript Concepts Learned

* Async / Await
* try...catch
* Module Exports
* CommonJS (`require`)
* Object Destructuring
* Early Return Pattern
* Automatic Semicolon Insertion (ASI)

---

# Express Concepts Learned

* Express Server
* Routing
* Controllers
* Middleware
* Request Object
* Response Object
* next() Function

---

# MongoDB Concepts Learned

* Database Connection
* Schema
* Model
* findOne()
* create()

---

# Security Concepts Learned

* Password Hashing
* Password Comparison
* JWT Authentication
* Authorization Header
* Protected APIs
* Environment Variables

---

# APIs Completed

| API             | Status |
| --------------- | ------ |
| Register User   | ✅      |
| Login User      | ✅      |
| JWT Middleware  | ✅      |
| Protected Route | ✅      |

---

# Next Phase

The next module will focus on the core functionality of the Contact Manager.

Planned implementation:

* Contact Model
* Add Contact API
* Get All Contacts
* Get Single Contact
* Update Contact
* Delete Contact
* Contact Search
* Pagination
* File Upload (Profile Images)
* React Frontend Integration

---

## Progress Summary

| Module                | Status     |
| --------------------- | ---------- |
| Project Setup         | ✅ Complete |
| MongoDB Configuration | ✅ Complete |
| User Model            | ✅ Complete |
| Authentication        | ✅ Complete |
| JWT Middleware        | ✅ Complete |
| Protected Routes      | ✅ Complete |
| Contact CRUD          | ⏳ Next     |
| React Frontend        | ⏳ Pending  |
| Deployment            | ⏳ Pending  |

---
