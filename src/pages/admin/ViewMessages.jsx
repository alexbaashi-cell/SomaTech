import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../../config';

const ViewMessages = () => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/messages`);
            setMessages(res.data);
        } catch (error) {
            console.error('Error fetching messages:', error);
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Messages</h1>

            <div className="grid gap-6">
                {messages.map((msg) => (
                    <div key={msg.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-lg text-gray-900 dark:text-white">{msg.name}</h3>
                                <p className="text-sm text-gray-500">{msg.email}</p>
                            </div>
                            <span className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                            {msg.message}
                        </p>
                    </div>
                ))}
                {messages.length === 0 && (
                    <p className="text-center text-gray-500">No messages yet.</p>
                )}
            </div>
        </div>
    );
};

export default ViewMessages;
