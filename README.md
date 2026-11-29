# Velours — Fashion Marketplace

A full-stack, request-driven fashion marketplace designed for the Tunisian market, connecting customers, fashion boutiques, tailors, and independent designers.

Unlike traditional e-commerce platforms, Velours allows customers to express their fashion needs first, enabling professionals to respond with personalized offers.

## Overview

Customers submit fashion inspirations, images, preferences, and budgets. Fashion professionals can then propose existing products, alternatives, or custom-made creations.

Velours brings fashion discovery, personalized offers, communication, and order management into a single platform.

## Key Features

### Customer
- Account registration and authentication
- Fashion requests with image uploads
- Personalized fashion preferences
- Offer comparison and selection
- Order management and tracking
- Private messaging and notifications
- Reviews and ratings

### Fashion Professionals
- Professional profiles
- Boutique, tailor, and hybrid seller accounts
- Marketplace opportunity feed
- Personalized offer submissions
- Order and deposit confirmation workflows
- Customer communication
- Review responses and reporting

### Administration
- Administrative dashboard
- User management
- Report moderation
- Role-based access control

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 8, React Router 7 |
| Backend | Node.js, Express.js 4 |
| Database | MongoDB, Mongoose 8 |
| Authentication | JWT, bcryptjs |
| File Uploads | Multer |
| Security Middleware | Helmet, CORS, Express Rate Limit |
| Icons | Lucide React |
| Version Control | Git, GitHub |

## Architecture

The application follows a client-server architecture with a React frontend communicating with an Express REST API backed by MongoDB.

- 11 frontend pages
- 7 database models
- 9 backend route modules
- Authentication and upload middleware
- Centralized authentication context

## Project Structure

    Velours/
    ├── backend/
    │   ├── src/
    │   │   ├── middleware/
    │   │   ├── models/
    │   │   ├── routes/
    │   │   ├── utils/
    │   │   ├── seed.js
    │   │   └── server.js
    │   ├── uploads/
    │   ├── .env.example
    │   └── package.json
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   ├── api.js
    │   │   └── App.jsx
    │   ├── .env.example
    │   └── package.json
    ├── .gitignore
    └── README.md

## Getting Started

### Prerequisites

- Node.js 22.12 or later within the supported Node.js release range
- npm
- MongoDB or MongoDB Atlas

### Backend Setup

    cd backend
    npm ci

Create a `.env` file using `.env.example` as a template and configure your database connection and authentication secret.

    npm run dev

Backend: http://localhost:5000

### Frontend Setup

Open a separate terminal:

    cd frontend
    npm ci

Configure the frontend environment variables using `.env.example` if necessary.

    npm run dev

Frontend: http://localhost:5173

### Production Build

    cd frontend
    npm run build

## Business Logic

- Customers can publish fashion requests free of charge.
- Professionals submit offers based on customer requirements.
- Selecting an offer creates an order awaiting deposit confirmation.
- Professionals confirm the deposit before starting the order.
- The platform does not directly process customer payments in V1.
- Reviews are restricted to completed orders.
- Administrators moderate reported content.

## Development and Maintenance

The project has undergone dependency modernization, including:

- Migration from Vite 5 to Vite 8.
- Migration from React Router 6 to React Router 7.
- Express and Mongoose dependency updates.
- Replacement of Nodemon with native Node.js watch mode.
- Environment variable and sensitive file protection.
- Successful frontend production build.
- Backend JavaScript syntax validation.
- Zero vulnerabilities reported by frontend and backend npm audits as of November 29, 2026.

## Project Status

**Version 1 — MVP / Portfolio Project**

The frontend and backend have been developed and can run locally. Further integration testing and security validation are required before production deployment.

### Future Improvements

- Phone verification through SMS and OTP
- Cloud-based image storage
- Transactional email notifications
- Integrated payment and subscription systems
- Automated unit and end-to-end testing
- Production monitoring and database backups
- Additional security hardening

## Author

**Ranim Mimouna**

Software Engineering Student — Full-Stack Development

Developed as a personal software engineering project exploring marketplace architecture, REST API development, authentication, database modeling, and user-centered product design.