import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2 } from 'lucide-react';
import API_URL from '../../config';

const ManageLinks = () => {
    const [links, setLinks] = useState([]);
    const [newLink, setNewLink] = useState({ name: '', url: '', desc: '', color: 'text-blue-600', bg: 'bg-blue-50' });

    useEffect(() => {
        fetchLinks();
    }, []);

    const fetchLinks = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/links`);
            setLinks(res.data);
        } catch (error) {
            console.error('Error fetching links:', error);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/api/links`, newLink);
            setNewLink({ name: '', url: '', desc: '', color: 'text-blue-600', bg: 'bg-blue-50' });
            fetchLinks();
        } catch (error) {
            console.error('Error adding link:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/api/links/${id}`);
                fetchLinks();
            } catch (error) {
                console.error('Error deleting link:', error);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Manage Links</h1>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm mb-8">
                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add New Link</h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="Tool Name"
                        value={newLink.name}
                        onChange={(e) => setNewLink({ ...newLink, name: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                        required
                    />
                    <input
                        type="url"
                        placeholder="URL"
                        value={newLink.url}
                        onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                        required
                    />
                    <textarea
                        placeholder="Description"
                        value={newLink.desc}
                        onChange={(e) => setNewLink({ ...newLink, desc: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600 md:col-span-2"
                    />
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2 md:col-span-2">
                        <Plus size={20} /> Add Link
                    </button>
                </form>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">URL</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {links.map((link) => (
                            <tr key={link.id} className="border-b border-gray-100 dark:border-gray-700">
                                <td className="p-4 font-medium text-gray-900 dark:text-white">{link.name}</td>
                                <td className="p-4 text-gray-500 truncate max-w-xs">{link.url}</td>
                                <td className="p-4 text-right">
                                    <button onClick={() => handleDelete(link.id)} className="text-red-500 hover:text-red-700">
                                        <Trash2 size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageLinks;
