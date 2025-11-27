import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Download, FileText, FileCode, Book } from 'lucide-react';
import API_URL from '../config';

const Files = () => {
    const [files, setFiles] = useState([]);

    useEffect(() => {
        const fetchFiles = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/files`);
                setFiles(res.data);
            } catch (error) {
                console.error('Error fetching files:', error);
            }
        };
        fetchFiles();
    }, []);

    const getIcon = (type) => {
        switch (type) {
            case 'PDF': return <FileText className="text-red-500" />;
            case 'E-Book': return <Book className="text-green-500" />;
            case 'Guide': return <FileCode className="text-blue-400" />;
            default: return <FileText className="text-gray-500" />;
        }
    };

    return (
        <div className="p-8 pt-24 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-4xl font-bold mb-4 text-center">Faylal & Dukumiintiyo</h1>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-12">
                    Soo degso buugaag, hagayaal, iyo cheat sheets bilaash ah.
                </p>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wider">
                                <tr>
                                    <th className="p-6 font-semibold">Magaca Faylka</th>
                                    <th className="p-6 font-semibold">Nooca</th>
                                    <th className="p-6 font-semibold">Cabbirka</th>
                                    <th className="p-6 font-semibold text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {files.map((file) => (
                                    <tr key={file.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group">
                                        <td className="p-6 flex items-center gap-4">
                                            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors shadow-sm">
                                                {getIcon(file.type)}
                                            </div>
                                            <span className="font-medium text-lg">{file.name}</span>
                                        </td>
                                        <td className="p-6 text-gray-500 dark:text-gray-400 font-medium">
                                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs">
                                                {file.type}
                                            </span>
                                        </td>
                                        <td className="p-6 text-gray-500 dark:text-gray-400">{file.size}</td>
                                        <td className="p-6 text-right">
                                            <button className="px-6 py-2.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl text-sm font-bold hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all transform hover:scale-105 flex items-center gap-2 ml-auto shadow-sm">
                                                <Download size={18} />
                                                Soo Degso
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Files;
