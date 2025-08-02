import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

const LoginSignup = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'Customer', // Default role for signup
    });
    const history = useHistory();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
        try {
            const response = await axios.post(endpoint, formData);
            localStorage.setItem('token', response.data.token);
            history.push('/'); // Redirect to landing page after successful login/signup
        } catch (error) {
            console.error('Error during authentication', error);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6">{isLogin ? 'Login' : 'Signup'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Username</label>
                        <input
                            type="text"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            className="border rounded w-full py-2 px-3"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="border rounded w-full py-2 px-3"
                        />
                    </div>
                    {!isLogin && (
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-2">Role</label>
                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="border rounded w-full py-2 px-3"
                            >
                                <option value="Customer">Customer</option>
                                <option value="Designer">Designer</option>
                            </select>
                        </div>
                    )}
                    <button type="submit" className="bg-blue-500 text-white rounded py-2 px-4">
                        {isLogin ? 'Login' : 'Signup'}
                    </button>
                </form>
                <p className="mt-4 text-sm">
                    {isLogin ? 'Don’t have an account? ' : 'Already have an account? '}
                    <button onClick={() => setIsLogin(!isLogin)} className="text-blue-500">
                        {isLogin ? 'Signup' : 'Login'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginSignup;