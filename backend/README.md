# Fashion Voting and Shopping Platform - Backend

## Overview
This backend application is built using Node.js and Express, serving as the API for a dynamic fashion voting and shopping platform. It supports user authentication, design submissions, voting, and order management.

## Features
- **User Roles**: Supports three user roles - Designer, Customer/Voter, and Admin.
- **Design Submission**: Designers can submit their fashion designs, which require admin approval.
- **Voting System**: Customers can vote for designs during specified voting weeks.
- **Shopping Window**: Top voted designs are available for pre-order/purchase.
- **Admin Dashboard**: Admins can manage submissions, votes, and orders.

## Tech Stack
- **Backend**: Node.js, Express
- **Database**: MongoDB (using Mongoose)
- **Authentication**: JWT-based authentication
- **File Uploads**: Cloudinary for image uploads

## Project Structure
```
backend/
├── src/
│   ├── controllers/          # Controllers for handling requests
│   ├── middleware/           # Middleware for authentication and role checking
│   ├── models/               # Mongoose models for MongoDB
│   ├── routes/               # RESTful API routes
│   ├── utils/                # Utility functions (e.g., cycle management)
│   ├── app.js                # Express app initialization
│   └── server.js             # Server setup and listening
├── .env                       # Environment variables
├── package.json               # Project dependencies and scripts
└── README.md                  # Documentation for the backend
```

## Setup Instructions
1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd fashion-voting-platform/backend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the `backend` directory and add your MongoDB connection string and JWT secret.

4. **Run the server**:
   ```
   npm start
   ```

## API Endpoints
- **Authentication**: `/api/auth`
- **Designs**: `/api/design`
- **Voting**: `/api/vote`
- **Orders**: `/api/order`
- **Admin**: `/api/admin`

## Cron Jobs
The application uses cron jobs to manage the bi-weekly cycle of design submissions and voting. This ensures that the system automatically transitions between states without manual intervention.

## Contribution
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.