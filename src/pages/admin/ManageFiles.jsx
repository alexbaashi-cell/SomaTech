import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2 } from 'lucide-react';
import API_URL from '../../config';

const ManageFiles = () => {
    const [files, setFiles] = useState([]);
    const [newFile, setNewFile] = useState({ name: '', type: 'PDF', size: '', url: '' });

    useEffect(() => {
        fetchFiles();
    }, []);

    const fetchFiles = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/files`);
            setFiles(res.data);
        } catch (error) {
            console.error('Error fetching files:', error);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/api/files`, newFile);
            setNewFile({ name: '', type: 'PDF', size: '', url: '' });
            fetchFiles();
        } catch (error) {
            console.error('Error adding file:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/api/files/${id}`);
                fetchFiles();
            } catch (error) {
                console.error('Error deleting file:', error);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Manage Files</h1>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm mb-8">
                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add New File</h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="File Name"
                        value={newFile.name}
                        onChange={(e) => setNewFile({ ...newFile, name: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                        required
                    />
                    <select
                        value={newFile.type}
                        onChange={(e) => setNewFile({ ...newFile, type: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                    >
                        <option value="PDF">PDF</option>
                        <option value="E-Book">E-Book</option>
                        <option value="Guide">Guide</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Size (e.g. 2.4 MB)"
                        value={newFile.size}
                        onChange={(e) => setNewFile({ ...newFile, size: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                    />
                    <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2">
                        <Plus size={20} /> Add File
                    </button>
                </form>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Size</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {files.map((file) => (
                            <tr key={file.id} className="border-b border-gray-100 dark:border-gray-700">
                                <td className="p-4 font-medium text-gray-900 dark:text-white">{file.name}</td>
                                <td className="p-4 text-gray-500">{file.type}</td>
                                <td className="p-4 text-gray-500">{file.size}</td>
                                <td className="p-4 text-right">
                                    <button onClick={() => handleDelete(file.id)} className="text-red-500 hover:text-red-700">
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

export default ManageFiles;
