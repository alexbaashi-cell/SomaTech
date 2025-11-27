import React from 'react';
import { Target, Heart, Users, Sparkles } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
            {/* Hero Section */}
            <div className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800 overflow-hidden">
                <div className="absolute inset-0 opacity-10 dark:opacity-5 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
                        Ku Saabsan SomaTech
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed">
                        SomaTech waxa ay bulshada Soomaaliyeed u keenaysaa barashada AI-ga casriga ah si fudud, bilaash ah, oo tayo leh.
                    </p>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600 dark:text-blue-400">
                            <Target size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Hadafkayaga</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            In aan hubinno in qof kasta oo Soomaali ah uu helo fursad uu ku barto tiknoolajiyadda casriga ah ee dunida wax ka beddelaysa.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600 dark:text-red-400">
                            <Heart size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Bilaash & Tayo</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Waxbarashadu waa xaq, ma ahan mudnaan. Sidaas darteed, dhammaan casharrada SomaTech waa bilaash oo tayo sare leh.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center transform hover:-translate-y-2 transition-transform duration-300">
                        <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-600 dark:text-purple-400">
                            <Users size={32} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Bulsho</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Waxaan dhisaynaa bulsho is caawisa, isna dhiirigelisa si aan u wada gaarno guul dhanka tiknoolajiyadda ah.
                        </p>
                    </div>
                </div>
            </div>

            {/* Story Section */}
            <div className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                            <Sparkles className="text-yellow-500" />
                            Waa Maxay Sababta SomaTech?
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                            Dunidu way isbedelaysaa, AI-guna waa mustaqbalka. Laakiin inta badan aqoontaas waxaa lagu bixiyaa luuqado qalaad. SomaTech waxay u taagan tahay inay buuxiso booskaas, iyadoo bixinaysa casharro af-Soomaali ah oo la fahmi karo.
                        </p>
                        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                            Waxaan aaminsanahay in luuqaddu aysan noqon caqabad hortaagan barashada tiknoolajiyadda. Ku soo biir safarkan oo noqo qayb ka mid ah mustaqbalka.
                        </p>
                    </div>
                    <div className="flex-1 relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform rotate-3 opacity-20 blur-lg"></div>
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80"
                            alt="Students learning"
                            className="relative rounded-2xl shadow-2xl w-full object-cover h-80"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
