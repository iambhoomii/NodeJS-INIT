# Mock User API

## Overview

A mock REST API built with Express.js for frontend integration before implementing real backend logic.

## Installation

```bash
npm install
npm run dev
```

## Base URL

`http://localhost:3000/api/users`

## Endpoints

* GET `/api/users` - Get all users
* GET `/api/users/:id` - Get a user by ID
* POST `/api/users` - Create a mock user
* PUT `/api/users/:id` - Update a mock user
* DELETE `/api/users/:id` - Delete a mock user

## Response Format

All API responses use a consistent structure with:

* `success`
* `message`
* `data`

## Frontend Integration

Frontend developers can use the documented endpoints and response formats while the backend uses mock data.

## Future Enhancement

Mock responses can be replaced with a real database and business logic without changing the API contract.

## Task 4 Features

* PostgreSQL database
* Prisma ORM
* Versioned migrations
* Normalized database schema
* ER diagram
* Primary key and unique constraints
* Database indexes
* Real sample data
* Database design documentation

