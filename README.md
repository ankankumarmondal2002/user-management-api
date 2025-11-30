# User Management REST API (Node.js + Express)

This project implements a complete **RESTful API** using Node.js and Express.js.  
It includes all CRUD operations, middleware, validation, and error handling.  
All API tests were performed using Thunder Client, and screenshots are embedded below.

---

# 📁 Project Structure

user-management-api/
│── server.js
│── package.json
│── README.md
│
├── routes/
│   └── userRoutes.js
│
├── middleware/
│   ├── logger.js
│   └── validateUser.js
│
├── data/
│   └── users.js
│
└── docs/
    └── screenshots/
        ├── get-users.png
        ├── get-user-1.png
        ├── get-user-999.png
        ├── post-user-valid.png
        ├── post-user-invalid.png
        ├── put-user-3.png
        ├── put-user-999.png
        ├── put-user-invalid.png
        ├── delete-user-3.png
        └── delete-user-999.png

---

# How to Run the Project

### Install dependencies:

npm install

### Start the Server:

npm run dev

### Default URL:

http://localhost:3000

# API Endpoints & Thunder Client Test Results

## Below are all test cases along with actual Thunder Client screenshots stored in docs/screenshots/.

## GET /users — 200 OK
![GET Users](docs/screenshots/get-users.png)

## GET /users/1 — 200 OK
![GET User 1](docs/screenshots/get-user-1.png)

## GET /users/999 — 404 Not Found
![GET User 999](docs/screenshots/get-user-999.png)

---

## POST /user — 201 Created
![POST Valid](docs/screenshots/post-user-valid.png)

## POST /user — 400 Bad Request
![POST Invalid](docs/screenshots/post-user-invalid.png)

---

## PUT /user/3 — 200 OK
![PUT User 3](docs/screenshots/put-user-3.png)

## PUT /user/999 — 404 Not Found
![PUT User 999](docs/screenshots/put-user-999.png)

## PUT /user/3 — 400 Bad Request
![PUT Invalid](docs/screenshots/put-user-invalid.png)

---

## DELETE /user/3 — 200 OK
![DELETE User 3](docs/screenshots/delete-user-3.png)

## DELETE /user/999 — 404 Not Found
![DELETE User 999](docs/screenshots/delete-user-999.png)


# Middleware Used
## 1. logger.js

Logs request method, URL, status code, and response time.

Helps track API activity.

## 2. validateUser.js

Validates required fields for POST and PUT routes:

firstName

lastName

hobby

Returns 400 Bad Request on missing fields.

# ⚠️ Error Handling

This project includes comprehensive error handling:

404 Not Found → Missing route or user

400 Bad Request → Invalid input

500 Internal Server Error → Unexpected issues

Proper JSON error messages for each case

# Data Source

User data is stored in an in-memory array:

data/users.js
