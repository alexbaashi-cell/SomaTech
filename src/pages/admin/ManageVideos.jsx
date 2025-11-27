import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Upload } from 'lucide-react';
import API_URL from '../../config';

const ManageVideos = () => {
    const [videos, setVideos] = useState([]);
    const [newVideo, setNewVideo] = useState({ title: '', duration: '', url: '', thumbnail: 'bg-blue-100' });
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/videos`);
            setVideos(res.data);
        } catch (error) {
            console.error('Error fetching videos:', error);
        }
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        setUploading(true);

        let videoUrl = newVideo.url;

        // If file is selected, upload it first
        if (file) {
            const formData = new FormData();
            formData.append('video', file);
            try {
                const uploadRes = await axios.post(`${API_URL}/api/upload/video`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                videoUrl = `${API_URL}` + uploadRes.data.url;
            } catch (error) {
                console.error('Error uploading video:', error);
                alert('Failed to upload video');
                setUploading(false);
                return;
            }
        }

        try {
            await axios.post(`${API_URL}/api/videos`, { ...newVideo, url: videoUrl });
            setNewVideo({ title: '', duration: '', url: '', thumbnail: 'bg-blue-100' });
            setFile(null);
            fetchVideos();
        } catch (error) {
            console.error('Error adding video:', error);
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/api/videos/${id}`);
                fetchVideos();
            } catch (error) {
                console.error('Error deleting video:', error);
            }
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Manage Videos</h1>

            {/* Add Form */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm mb-8">
                <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Add New Video</h2>
                <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="Video Title"
                        value={newVideo.title}
                        onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Duration (e.g. 10:05)"
                        value={newVideo.duration}
                        onChange={(e) => setNewVideo({ ...newVideo, duration: e.target.value })}
                        className="px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                    />

                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Upload Video File</label>
                        <div className="flex items-center gap-4">
                            <input
                                type="file"
                                accept="video/*"
                                onChange={handleFileChange}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-900/20 dark:file:text-blue-400"
                            />
                            <span className="text-gray-500">OR</span>
                            <input
                                type="text"
                                placeholder="External URL (YouTube, etc)"
                                value={newVideo.url}
                                onChange={(e) => setNewVideo({ ...newVideo, url: e.target.value })}
                                className="flex-1 px-4 py-2 rounded-lg border dark:bg-gray-700 dark:border-gray-600"
                                disabled={!!file}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={uploading}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2 md:col-span-2 disabled:opacity-50"
                    >
                        {uploading ? <Upload className="animate-bounce" size={20} /> : <Plus size={20} />}
                        {uploading ? 'Uploading...' : 'Add Video'}
                    </button>
                </form>
            </div>

            {/* List */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="p-4">Title</th>
                            <th className="p-4">Source</th>
                            <th className="p-4">Duration</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {videos.map((video) => (
                            <tr key={video.id} className="border-b border-gray-100 dark:border-gray-700">
                                <td className="p-4 font-medium text-gray-900 dark:text-white">{video.title}</td>
                                <td className="p-4 text-gray-500 text-sm truncate max-w-xs">
                                    {video.url && video.url.includes('localhost') ? 'Local File' : 'External Link'}
                                </td>
                                <td className="p-4 text-gray-500">{video.duration}</td>
                                <td className="p-4 text-right">
                                    <button onClick={() => handleDelete(video.id)} className="text-red-500 hover:text-red-700">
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

export default ManageVideos;
