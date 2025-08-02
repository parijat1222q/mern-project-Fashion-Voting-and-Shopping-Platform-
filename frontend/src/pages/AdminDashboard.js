import React, { useEffect, useState } from 'react';
import { getDesigns, getVotes, getOrders } from '../api';

const AdminDashboard = () => {
    const [designs, setDesigns] = useState([]);
    const [votes, setVotes] = useState([]);
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const designsData = await getDesigns();
            const votesData = await getVotes();
            const ordersData = await getOrders();

            setDesigns(designsData);
            setVotes(votesData);
            setOrders(ordersData);
        };

        fetchData();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
            <div className="mb-6">
                <h2 className="text-xl font-semibold">Design Submissions</h2>
                <ul>
                    {designs.map(design => (
                        <li key={design._id} className="border-b py-2">
                            <p>{design.title}</p>
                            <p>{design.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mb-6">
                <h2 className="text-xl font-semibold">Votes</h2>
                <ul>
                    {votes.map(vote => (
                        <li key={vote._id} className="border-b py-2">
                            <p>User ID: {vote.userId} - Design ID: {vote.designId}</p>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mb-6">
                <h2 className="text-xl font-semibold">Orders</h2>
                <ul>
                    {orders.map(order => (
                        <li key={order._id} className="border-b py-2">
                            <p>Design ID: {order.designId} - Customer: {order.customerDetails.name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AdminDashboard;