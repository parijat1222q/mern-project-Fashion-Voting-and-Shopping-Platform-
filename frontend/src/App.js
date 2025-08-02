import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginSignup from './pages/LoginSignup';
import DesignerSubmission from './pages/DesignerSubmission';
import VotingPage from './pages/VotingPage';
import ShoppingPage from './pages/ShoppingPage';
import AdminDashboard from './pages/AdminDashboard';
import MyDesignsOrders from './pages/MyDesignsOrders';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Switch>
          <Route path="/" exact component={LandingPage} />
          <Route path="/login" component={LoginSignup} />
          <ProtectedRoute path="/designer-submission" component={DesignerSubmission} />
          <ProtectedRoute path="/voting" component={VotingPage} />
          <ProtectedRoute path="/shopping" component={ShoppingPage} />
          <ProtectedRoute path="/admin" component={AdminDashboard} />
          <ProtectedRoute path="/my-designs-orders" component={MyDesignsOrders} />
        </Switch>
      </Router>
    </AuthProvider>
  );
}

export default App;