import React from 'react';

const LandingPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-4">Welcome to the Fashion Voting and Shopping Platform</h1>
            <p className="text-lg mb-8">Discover the latest fashion designs, vote for your favorites, and shop the top picks!</p>
            <div className="flex space-x-4">
                <a href="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Login</a>
                <a href="/signup" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Sign Up</a>
            </div>
        </div>
    );
};

export default LandingPage;