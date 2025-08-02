import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const MyDesignsOrders = () => {
    const { user } = useAuth();
    const [designs, setDesigns] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchDesigns = async () => {
            try {
                const response = await axios.get('/api/design/my-designs', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                });
                setDesigns(response.data);
            } catch (error) {
                console.error('Error fetching designs:', error);
            }
        };

        const fetchOrders = async () => {
            try {
                const response = await axios.get('/api/order/my-orders', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`,
                    },
                });
                setOrders(response.data);
            } catch (error) {
                console.error('Error fetching orders:', error);
            }
        };

        fetchDesigns();
        fetchOrders();
    }, [user.id]);

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">My Designs</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {designs.map(design => (
                    <div key={design._id} className="border p-4 rounded shadow">
                        <img src={design.imageUrl} alt={design.title} className="w-full h-48 object-cover mb-2" />
                        <h2 className="text-lg font-semibold">{design.title}</h2>
                        <p>{design.description}</p>
                    </div>
                ))}
            </div>

            <h1 className="text-2xl font-bold mt-8 mb-4">My Orders</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {orders.map(order => (
                    <div key={order._id} className="border p-4 rounded shadow">
                        <h2 className="text-lg font-semibold">Order ID: {order._id}</h2>
                        <p>Design: {order.designId?.title}</p>
                        <p>Size: {order.size}</p>
                        <p>Status: {order.status}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MyDesignsOrders;