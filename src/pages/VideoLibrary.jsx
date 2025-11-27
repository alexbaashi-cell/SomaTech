import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Search, Clock, X } from 'lucide-react';
import API_URL from '../config';

const VideoLibrary = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [videos, setVideos] = useState([]);
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/videos`);
                setVideos(res.data);
            } catch (error) {
                console.error('Error fetching videos:', error);
            }
        };
        fetchVideos();
    }, []);

    const filteredVideos = videos.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-8 pt-24 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-8 text-center">Maktabadda Muuqaallada</h1>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto mb-12 relative">
                    <input
                        type="text"
                        placeholder="Raadi cashar ama muuqaal..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-6 py-4 pl-14 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-lg"
                    />
                    <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={24} />
                </div>

                {/* Video Player Modal */}
                {selectedVideo && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                        <div className="bg-white dark:bg-gray-900 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl">
                            <div className="p-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-800">
                                <h3 className="text-xl font-bold">{selectedVideo.title}</h3>
                                <button onClick={() => setSelectedVideo(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="aspect-video bg-black">
                                <video
                                    src={selectedVideo.url}
                                    controls
                                    autoPlay
                                    className="w-full h-full"
                                >
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-600 dark:text-gray-400">
                                    {selectedVideo.description || 'No description available.'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Video Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVideos.map((video) => (
                        <div
                            key={video.id}
                            onClick={() => setSelectedVideo(video)}
                            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer transform hover:-translate-y-1"
                        >
                            <div className={`aspect-video ${video.thumbnail || 'bg-blue-100 dark:bg-blue-900/30'} relative flex items-center justify-center group-hover:brightness-95 transition-all`}>
                                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                    <Play size={20} className="text-blue-600 ml-1" fill="currentColor" />
                                </div>
                                <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded-md font-medium flex items-center gap-1">
                                    <Clock size={12} /> {video.duration}
                                </span>
                            </div>
                            <div className="p-4">
                                <h3 className="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {video.title}
                                </h3>
                                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                                    <span>{video.views || '0'} views</span>
                                    <span>Latest</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VideoLibrary;
