import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Auth API calls
export const signup = async (userData) => {
    const response = await axios.post(`${API_URL}/auth/signup`, userData);
    return response.data;
};

export const login = async (credentials) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials);
    return response.data;
};

// Design API calls
export const submitDesign = async (designData, token) => {
    const response = await axios.post(`${API_URL}/design/submit`, designData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const getDesigns = async () => {
    const response = await axios.get(`${API_URL}/design/`);
    return response.data;
};

// Voting API calls
export const voteForDesign = async (voteData, token) => {
    const response = await axios.post(`${API_URL}/vote/submit`, voteData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const getTopDesigns = async () => {
    const response = await axios.get(`${API_URL}/vote/top`);
    return response.data;
};

// Order API calls
export const placeOrder = async (orderData, token) => {
    const response = await axios.post(`${API_URL}/order/`, orderData, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};

export const getUserOrders = async (token) => {
    const response = await axios.get(`${API_URL}/order/my-orders`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
};