import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ShoppingPage = () => {
    const [topDesigns, setTopDesigns] = useState([]);

    useEffect(() => {
        const fetchTopDesigns = async () => {
            try {
                const response = await axios.get('/api/vote/top'); // Adjust the endpoint as necessary
                setTopDesigns(response.data);
            } catch (error) {
                console.error('Error fetching top designs:', error);
            }
        };

        fetchTopDesigns();
    }, []);

    const handlePreOrder = async (designId) => {
        // Logic for pre-ordering a design
        const orderDetails = {
            designId,
            size: 'M', // Example size, you can modify this to get user input
            customerDetails: {
                // Add customer details here
            },
        };

        try {
            await axios.post('/api/order/', orderDetails, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            }); // Adjust the endpoint as necessary
            alert('Pre-order successful!');
        } catch (error) {
            console.error('Error placing pre-order:', error);
            alert('Failed to place pre-order.');
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Top 20 Designs</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {topDesigns.map((design) => (
                    <div key={design._id} className="border rounded-lg p-4">
                        <img src={design.design?.imageUrl} alt={design.design?.title} className="w-full h-48 object-cover mb-2" />
                        <h2 className="text-xl font-semibold">{design.design?.title}</h2>
                        <p>{design.design?.description}</p>
                        <p>Total Votes: {design.totalVotes}</p>
                        <button
                            onClick={() => handlePreOrder(design._id)}
                            className="mt-2 bg-blue-500 text-white py-2 px-4 rounded"
                        >
                            Pre-order
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ShoppingPage;