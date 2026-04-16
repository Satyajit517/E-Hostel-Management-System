// File: hostel-frontend/src/components/admin/BlockManager.js
import React, { useState } from 'react';
import api from '../../services/api';

const BlockManager = () => {
    const [blockData, setBlockData] = useState({ blockName: '', totalCapacity: '' });
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/admin/blocks', blockData);
            setMessage(`Success: Block ${response.data.blockName} created!`);
            setBlockData({ blockName: '', totalCapacity: '' }); // Reset form
        } catch (error) {
            setMessage('Error creating block. Please try again.');
        }
    };

    return (
        <div className="manager-container">
            <h3>Create New Hostel Block</h3>
            {message && <div className="alert">{message}</div>}
            
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="form-group">
                    <label>Block Name (e.g., Block A)</label>
                    <input 
                        type="text" 
                        value={blockData.blockName} 
                        onChange={(e) => setBlockData({...blockData, blockName: e.target.value})}
                        required 
                    />
                </div>
                <div className="form-group">
                    <label>Total Capacity</label>
                    <input 
                        type="number" 
                        value={blockData.totalCapacity} 
                        onChange={(e) => setBlockData({...blockData, totalCapacity: e.target.value})}
                        required 
                    />
                </div>
                <button type="submit" className="submit-btn">Create Block</button>
            </form>
        </div>
    );
};

export default BlockManager;