# Express Middleware Project

## Description
This project demonstrates how middleware works in an Express.js application. 
A custom logger middleware is implemented to log incoming HTTP requests.

## Features
- Express server setup
- Custom logger middleware
- REST APIs for user management
- CRUD operations (Create, Read, Update, Delete)
- API testing using Postman

## API Endpoints

GET /users  
Returns list of users

POST /users  
Adds a new user

PUT /users/:id  
Updates a user

DELETE /users/:id  
Deletes a user

## Technologies Used
- Node.js
- Express.js
- Postman
- Git & GitHub

## Author
Heema Sharma
## Project Structure

express-middleware-project
│
├── middleware
│   └── logger.js
│
├── routes
│   └── userRoutes.js
│
├── server.js
├── package.json
└── README.md