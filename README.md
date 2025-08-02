# Fashion Voting and Shopping Platform

## Overview
The Fashion Voting and Shopping Platform is a full-stack MERN application designed to facilitate a dynamic fashion voting and shopping experience. Users can participate as Designers, Customers, or Admins, each with specific roles and functionalities.

## Key Features
- **User Roles**:
  - **Designer**: Register/login, submit fashion designs (image, title, description).
  - **Customer/Voter**: Register/login, vote for designs, pre-order/purchase top designs.
  - **Admin**: Moderate submissions, manage voting integrity, declare winners, handle production/shipping.

- **Bi-weekly Cycle Automation**:
  - Weeks 1 & 3: Design submission open.
  - Weeks 2 & 4: Voting open.
  - Post-voting: Announce top 20 designs and open shopping window.

- **Design Submission**:
  - Upload artwork (PNG/JPG).
  - Admin approval for submissions.

- **Voting System**:
  - Customers can upvote designs during voting weeks.
  - Votes tracked to prevent multiple voting on the same design.

- **Shopping Window**:
  - Top 20 designs listed for pre-order/purchase.
  - Order information saved to MongoDB.

- **Manufacturing Flow (Simulated)**:
  - Mock data simulates order distribution across major cities.
  - Orders marked as shipped after processing.

- **Admin Dashboard**:
  - View designs, votes, and top 20 list.
  - Approve/reject submissions and manage orders.

## Tech Stack
- **Frontend**: React.js + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT-based login/signup
- **File Uploads**: Cloudinary or local server storage
- **Cycle Management**: Node cron jobs or backend timers

## Project Structure
```
fashion-voting-platform
├── backend
│   ├── src
│   ├── .env
│   ├── package.json
│   └── README.md
├── frontend
│   ├── public
│   ├── src
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md
├── README.md
```

## Getting Started
1. Clone the repository.
2. Navigate to the `backend` directory and install dependencies:
   ```
   cd backend
   npm install
   ```
3. Set up your environment variables in the `.env` file.
4. Start the backend server:
   ```
   npm start
   ```
5. Navigate to the `frontend` directory and install dependencies:
   ```
   cd frontend
   npm install
   ```
6. Start the frontend application:
   ```
   npm start
   ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.