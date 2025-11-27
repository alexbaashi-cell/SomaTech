import React from 'react';
import { Link } from 'react-router-dom';
import { Play, BookOpen, ArrowRight, Star, Users, Zap } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            {/* Hero Section */}
            <section className="relative py-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
                        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium text-sm mb-8 border border-blue-100 dark:border-blue-800">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    Waa Cusub: Koorsooyinka VEO 3
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 dark:from-blue-400 dark:via-purple-400 dark:to-blue-400 animate-gradient bg-300%">
                    SomaTech
                </h1>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                    Baro Tiknoolajiyadda AI-ga <br className="hidden md:block" /> Adigoo Somali Ku Hadlaya
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-10 leading-relaxed">
                    Wax walba waa bilaash, barashadaadu waa mudnaanta SomaTech.
                    Baro sida loo isticmaalo ChatGPT, Gemini, VEO 3, iyo qalab kale oo casri ah.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Link to="/courses" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30">
                        <Play size={24} fill="currentColor" />
                        Daawo Casharrada
                    </Link>
                    <Link to="/files" className="px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg">
                        <BookOpen size={24} />
                        Akhriso Dukumiintiyada
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800/50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all">
                            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
                                <Zap size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Casri & Degdeg</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Baro aaladaha ugu dambeeyay ee AI-ga sida ChatGPT-4o iyo Gemini Advanced.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all">
                            <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
                                <Star size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Tayada Koowaad</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Casharro si fiican loo diyaariyay oo af-Soomaali ah, laguna kalsoonaan karo.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all">
                            <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
                                <Users size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Bulsho Weyn</h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Ku biir kumanaan arday oo kale oo baranaya tiknoolajiyadda mustaqbalka.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Diyaar Ma U Tahay Inaad Wax Barato?</h2>
                    <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto relative z-10">
                        Ha ka harin dunida casriga ah. Billow maanta oo noqo qof la jaanqaada tiknoolajiyadda.
                    </p>
                    <Link to="/courses" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg relative z-10">
                        Billow Hadda <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
