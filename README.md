#  EventZen - Event Management System

## Overview
EventZen is a full-stack event management system that allows users to explore and register for events, while admins can manage events, vendors, and budgets.

---

##  Features

###  User Features
- User Registration & Login (JWT Authentication)
- View all events
- Register for events
- View registered events (My Registrations)

###  Admin Features
- Create, update, delete events
- Manage vendors
- Manage event budgets

---

##  Project Structure

eventzen/
├── frontend (React)
├── auth-service (Node.js)
├── event-service (Spring Boot)
├── budget-service (.NET)
├── docker-compose.yml

---

##  Tech Stack

- Frontend: React.js
- Backend:
  - Node.js (Authentication)
  - Spring Boot (Event Management)
  - .NET (Budget Management)
- Database: MongoDB / MySQL
- Containerization: Docker

---

##  Authentication
- JWT-based authentication
- Role-based access (Admin/User)

---

##  How to Run the Project

### Using Docker
```bash
docker-compose up