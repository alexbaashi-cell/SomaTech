import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import API_URL from '../config';

const UsefulLinks = () => {
    const [tools, setTools] = useState([]);

    useEffect(() => {
        const fetchLinks = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/links`);
                setTools(res.data);
            } catch (error) {
                console.error('Error fetching links:', error);
            }
        };
        fetchLinks();
    }, []);

    return (
        <div className="p-8 pt-24 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold mb-4 text-center">Isku Xirayaasha Faa'iidada Leh</h1>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
                    Liiska aaladaha AI ee ugu muhiimsan oo aad u baahan tahay inaad barato.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map((tool) => (
                        <a
                            key={tool.id}
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-transparent hover:border-blue-500/30 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight className="text-blue-500" />
                            </div>

                            <div className={`w-16 h-16 ${tool.bg || 'bg-blue-50'} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                <span className={`text-2xl font-bold ${tool.color || 'text-blue-600'}`}>{tool.name[0]}</span>
                            </div>

                            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {tool.name}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {tool.description}
                            </p>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default UsefulLinks;
