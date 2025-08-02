import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ component: Component, roles, ...rest }) => {
    const { user } = useAuth();

    return (
        <Route
            {...rest}
            render={props => {
                if (!user) {
                    // Not logged in, redirect to login page
                    return <Redirect to={{ pathname: '/login', state: { from: props.location } }} />;
                }

                if (roles && roles.indexOf(user.role) === -1) {
                    // Role not authorized, redirect to home page
                    return <Redirect to={{ pathname: '/' }} />;
                }

                // Authorized, return the component
                return <Component {...props} />;
            }}
        />
    );
};

export default ProtectedRoute;