import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Code, MessageSquare, Video, Cpu } from 'lucide-react';
import API_URL from '../config';

const Courses = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [courses, setCourses] = useState([]);

    const categories = ['All', 'ChatGPT', 'Gemini', 'VEO 3', 'Apps & AI Tools', 'Coding with AI'];

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/courses`);
                setCourses(res.data);
            } catch (error) {
                console.error('Error fetching courses:', error);
            }
        };
        fetchCourses();
    }, []);

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'MessageSquare': return <MessageSquare size={40} className="text-green-500" />;
            case 'Cpu': return <Cpu size={40} className="text-blue-500" />;
            case 'Video': return <Video size={40} className="text-purple-500" />;
            case 'Code': return <Code size={40} className="text-yellow-500" />;
            default: return <Cpu size={40} className="text-indigo-500" />;
        }
    };

    const filteredCourses = activeCategory === 'All'
        ? courses
        : courses.filter(course => course.category === activeCategory);

    return (
        <div className="p-8 pt-24 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                    Casharro & Koorsooyin
                </h1>
                <p className="text-center text-gray-600 dark:text-gray-400 mb-12 text-lg max-w-2xl mx-auto">
                    Dooro koorso oo billow barashada maanta. Dhammaan koorsooyinku waa bilaash.
                </p>

                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 ${activeCategory === cat
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <div key={course.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-transparent hover:border-blue-500/30 group">
                            <div className={`h-48 ${course.color || 'bg-blue-100'} rounded-xl mb-6 flex items-center justify-center transition-transform group-hover:scale-105 duration-500`}>
                                {getIcon(course.icon)}
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                                    {course.category}
                                </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {course.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2">
                                {course.description}
                            </p>
                            <button className="w-full py-3 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl font-bold hover:bg-blue-600 dark:hover:bg-blue-400 hover:text-white transition-all flex items-center justify-center gap-2">
                                <Play size={18} fill="currentColor" />
                                Daawo Hadda
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Courses;
