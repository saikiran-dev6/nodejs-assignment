
# Node.js Fundamentals and REST API Development

## Developer Details

- Name: Sai Kiran Shyamala
- Branch: Computer Science and Engineering

## Project Overview

This assignment demonstrates Node.js fundamentals,
Express.js server development, REST API implementation,
input validation, JSON data storage and API testing
using Postman.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- JSON
- Postman
- Git and GitHub
- Visual Studio Code

## Task 1: Canteen Billing System

The Canteen Billing System allows students to select
food items and generate bills automatically.

### Features

- Student name input
- Food item and quantity selection
- Automatic bill calculation
- GST calculation at 5%
- Unique order ID generation
- Input validation
- Local JSON order storage

### How to Run

    cd canteen-billing
    npm install
    node server.js

Open http://localhost:3000 in your browser.

### Sample Bill

- Veg Biryani (2): Rs. 240
- Tea (1): Rs. 15
- Subtotal: Rs. 255
- GST (5%): Rs. 12.75
- Total: Rs. 267.75

## Task 2: Hospital Appointment Booking System

The Hospital Appointment Booking System allows
patients to book appointments with available doctors
using a REST API.

### Features

- Patient registration details
- Doctor selection
- Appointment slot selection
- Phone number validation
- Duplicate appointment prevention
- Unique appointment ID generation
- Local JSON appointment storage
- REST API integration

### How to Run

    cd hospital-appointment
    npm install
    node server.js

Open http://localhost:5000 in your browser.

### REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Appointment booking page |
| GET | /api/appointments | Retrieve appointments |
| POST | /api/appointments | Book appointment |

### HTTP Status Codes

- 200 OK: Appointments retrieved successfully
- 201 Created: Appointment booked successfully
- 400 Bad Request: Invalid input
- 409 Conflict: Appointment slot already booked
- 500 Internal Server Error: Server error

## API Testing

The Hospital Appointment REST API is tested using
Postman for successful bookings, invalid phone
numbers, duplicate appointments and appointment
retrieval.

## Data Storage

Both applications use local JSON files for storage.

- orders.json
- appointments.json

These files are automatically generated and excluded
from GitHub using .gitignore.

## Limitations

These applications are educational prototypes.
They use local JSON storage and do not include
production-level authentication or database security.

## Learning Outcomes

- Understanding Node.js fundamentals
- Developing Express.js servers
- Handling GET and POST requests
- Building REST APIs
- Implementing input validation
- Handling HTTP status codes
- Working with JSON data
- Testing APIs using Postman
- Managing source code using Git and GitHub

## Author

Sai Kiran Shyamala
