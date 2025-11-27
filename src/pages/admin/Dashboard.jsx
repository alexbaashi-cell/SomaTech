import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, Video, FileText, BookOpen } from 'lucide-react';
import API_URL from '../../config';

const Dashboard = () => {
    const [stats, setStats] = useState({ courses: 0, videos: 0, files: 0, links: 0, messages: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/stats`);
                setStats(res.data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { title: 'Total Courses', value: stats.courses, icon: <BookOpen size={24} />, color: 'bg-blue-500' },
        { title: 'Total Videos', value: stats.videos, icon: <Video size={24} />, color: 'bg-purple-500' },
        { title: 'Total Files', value: stats.files, icon: <FileText size={24} />, color: 'bg-green-500' },
        { title: 'Messages', value: stats.messages, icon: <Users size={24} />, color: 'bg-orange-500' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Dashboard Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card) => (
                    <div key={card.title} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg ${card.color} text-white`}>
                                {card.icon}
                            </div>
                            <span className="text-3xl font-bold text-gray-900 dark:text-white">{card.value}</span>
                        </div>
                        <h3 className="text-gray-500 dark:text-gray-400 font-medium">{card.title}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
