import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
    const [designs, setDesigns] = useState([]);
    const [orders, setOrders] = useState([]);
    const [topDesigns, setTopDesigns] = useState([]);

    useEffect(() => {
        fetchDesigns();
        fetchOrders();
        fetchTopDesigns();
    }, []);

    const fetchDesigns = async () => {
        try {
            const response = await axios.get('/api/admin/designs');
            setDesigns(response.data);
        } catch (error) {
            console.error('Error fetching designs:', error);
        }
    };

    const fetchOrders = async () => {
        try {
            const response = await axios.get('/api/admin/orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const fetchTopDesigns = async () => {
        try {
            const response = await axios.get('/api/admin/top-designs');
            setTopDesigns(response.data);
        } catch (error) {
            console.error('Error fetching top designs:', error);
        }
    };

    const handleApprove = async (designId) => {
        try {
            await axios.post(`/api/admin/designs/${designId}/approve`);
            fetchDesigns();
        } catch (error) {
            console.error('Error approving design:', error);
        }
    };

    const handleReject = async (designId) => {
        try {
            await axios.delete(`/api/admin/designs/${designId}`);
            fetchDesigns();
        } catch (error) {
            console.error('Error rejecting design:', error);
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <section className="mb-8">
                <h2 className="text-xl font-semibold">Design Submissions</h2>
                <ul>
                    {designs.map(design => (
                        <li key={design._id} className="flex justify-between items-center border-b py-2">
                            <div>
                                <h3 className="font-medium">{design.title}</h3>
                                <p>{design.description}</p>
                            </div>
                            <div>
                                <button onClick={() => handleApprove(design._id)} className="bg-green-500 text-white px-2 py-1 rounded">Approve</button>
                                <button onClick={() => handleReject(design._id)} className="bg-red-500 text-white px-2 py-1 rounded ml-2">Reject</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
            <section>
                <h2 className="text-xl font-semibold">Orders</h2>
                <ul>
                    {orders.map(order => (
                        <li key={order._id} className="flex justify-between items-center border-b py-2">
                            <div>
                                <h3 className="font-medium">Order for: {order.designId?.title}</h3>
                                <p>Customer: {order.userId?.username}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
            <section className="mt-8">
                <h2 className="text-xl font-semibold">Top Designs</h2>
                <ul>
                    {topDesigns.map(design => (
                        <li key={design._id} className="border-b py-2">
                            <h3 className="font-medium">{design.design?.title}</h3>
                            <p>Total Votes: {design.totalVotes}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default AdminDashboard;