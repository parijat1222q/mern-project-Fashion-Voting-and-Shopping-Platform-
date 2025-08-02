import React, { useEffect, useState } from 'react';
import axios from 'axios';

const VotingPage = () => {
    const [designs, setDesigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [votedDesigns, setVotedDesigns] = useState(new Set());

    useEffect(() => {
        const fetchDesigns = async () => {
            try {
                const response = await axios.get('/api/design/'); // Adjust the endpoint as necessary
                setDesigns(response.data);
            } catch (err) {
                setError('Failed to fetch designs');
            } finally {
                setLoading(false);
            }
        };

        fetchDesigns();
    }, []);

    const handleVote = async (designId) => {
        if (votedDesigns.has(designId)) {
            alert('You have already voted for this design.');
            return;
        }

        try {
            await axios.post('/api/vote/submit', { designId }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            }); // Adjust the endpoint as necessary
            setVotedDesigns(prev => new Set(prev).add(designId));
        } catch (err) {
            setError('Failed to cast vote');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Vote for Your Favorite Designs</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {designs.map(design => (
                    <div key={design._id} className="border p-4 rounded shadow">
                        <img src={design.imageUrl} alt={design.title} className="w-full h-48 object-cover mb-2" />
                        <h2 className="text-xl font-semibold">{design.title}</h2>
                        <p>{design.description}</p>
                        <button 
                            onClick={() => handleVote(design._id)} 
                            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
                        >
                            Vote
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VotingPage;