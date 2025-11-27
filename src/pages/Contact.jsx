import React, { useState } from 'react';
import axios from 'axios';
import { Send } from 'lucide-react';
import API_URL from '../config';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await axios.post(`${API_URL}/api/contact`, formData);
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        } catch (error) {
            console.error('Error sending message:', error);
            setStatus('error');
        }
    };

    return (
        <div className="p-8 pt-24 min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-8">Nala Soo Xiriir</h1>

            <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
                {status === 'success' && (
                    <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-center">
                        Waad ku mahadsan tahay! Farriintaada waa la diray.
                    </div>
                )}
                {status === 'error' && (
                    <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg text-center">
                        Cilad ayaa dhacday. Fadlan isku day mar kale.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium mb-2">Magacaaga</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            placeholder="Gali magacaaga"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email-kaaga</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            placeholder="Gali email-kaaga"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Farriintaada</label>
                        <textarea
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none transition-all h-32 resize-none"
                            placeholder="Qor farriintaada..."
                            required
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        <Send size={18} />
                        {status === 'sending' ? 'Diraya...' : 'Dir Farriinta'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
