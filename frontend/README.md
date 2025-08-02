# Fashion Voting and Shopping Platform - Frontend

This repository contains the frontend code for the Fashion Voting and Shopping Platform, built using React.js and Tailwind CSS.

## Project Structure

- **public/**: Contains the static files for the application.
  - **index.html**: The main HTML file for the React application.

- **src/**: Contains the source code for the application.
  - **components/**: Reusable components for the application.
    - **AdminDashboard.jsx**: Component for the admin dashboard.
    - **DesignerSubmission.jsx**: Component for designers to submit their designs.
    - **LandingPage.jsx**: Component for the landing page.
    - **LoginSignup.jsx**: Component for user login and signup.
    - **MyDesignsOrders.jsx**: Component for users to view their designs and orders.
    - **ShoppingPage.jsx**: Component for displaying the top 20 designs for purchase.
    - **VotingPage.jsx**: Component for the voting interface.
  - **context/**: Context API for managing authentication state.
    - **AuthContext.js**: Provides context for authentication.
  - **hooks/**: Custom hooks for the application.
    - **useAuth.js**: Hook for handling authentication logic.
  - **pages/**: Main pages of the application.
    - **AdminDashboard.js**: Page for the admin dashboard.
    - **DesignerSubmission.js**: Page for design submissions.
    - **LandingPage.js**: Page for the landing view.
    - **LoginSignup.js**: Page for login and signup.
    - **MyDesignsOrders.js**: Page for viewing designs and orders.
    - **ShoppingPage.js**: Page for shopping the top designs.
    - **VotingPage.js**: Page for voting on designs.
  - **routes/**: Protected routes for the application.
    - **ProtectedRoute.js**: Component for protecting routes based on authentication.
  - **styles/**: Styles for the application.
    - **tailwind.css**: Tailwind CSS styles.
  - **App.js**: Main component that sets up routing.
  - **index.js**: Entry point for the React application.
  - **api.js**: Functions for making API calls to the backend.

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the frontend directory:
   ```
   cd fashion-voting-platform/frontend
   ```

3. Install dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm start
```

The application will be available at `http://localhost:3000`.

## Features

- User authentication with JWT
- Role-based access for Designers, Customers, and Admins
- Design submission and approval workflow
- Voting system for designs
- Shopping window for top voted designs
- Admin dashboard for managing submissions, votes, and orders

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License.