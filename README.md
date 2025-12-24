# City CRUD REST API

A clean, professional, and fully functional Express.js REST API for managing a **City** resource using in-memory storage. Implements complete CRUD operations with input validation, proper HTTP status codes, and beautiful interactive API documentation powered by Swagger UI.

Perfect for learning REST principles, backend interviews, or as a lightweight starter template.

## 🚀 Live Demo

**Interactive API Documentation (Swagger UI):**  
[https://city-crud-api.onrender.com/api-docs](https://city-crud-api.onrender.com/api-docs)  
*(Try out all endpoints directly in the browser — no Postman needed!)*

**Base URL:** `https://city-crud-api.onrender.com`

## ✨ Features

- Full **CRUD** operations for the `City` resource
- In-memory array storage (no database required)
- Input validation with meaningful error messages
- Proper RESTful design and HTTP status codes
- Interactive **Swagger/OpenAPI** documentation
- Clean, readable, and well-commented code
- Ready for production-like deployment

## 📋 API Endpoints

| Method | Endpoint         | Description                  | 
|--------|------------------|------------------------------|
| GET    | `/cities`        | Retrieve all cities          |
| GET    | `/cities/:id`    | Get a single city by ID      |
| POST   | `/cities`        | Create a new city            |
| PUT    | `/cities/:id`    | Update a city (full replace) |
| DELETE | `/cities/:id`    | Delete a city                |

### Example Request Body (POST / PUT)
```json
{
  "name": "Berlin",
  "country": "Germany",
  "population": 3645000
}
