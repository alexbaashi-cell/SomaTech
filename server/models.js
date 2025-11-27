const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, 'database.sqlite'),
    logging: false
});

const Course = sequelize.define('Course', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    category: { type: DataTypes.STRING },
    icon: { type: DataTypes.STRING }, // Store icon name or url
    color: { type: DataTypes.STRING }
});

const Video = sequelize.define('Video', {
    title: { type: DataTypes.STRING, allowNull: false },
    url: { type: DataTypes.STRING }, // YouTube ID or URL
    duration: { type: DataTypes.STRING },
    views: { type: DataTypes.STRING, defaultValue: '0' },
    thumbnail: { type: DataTypes.STRING }
});

const File = sequelize.define('File', {
    name: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.STRING }, // PDF, etc
    size: { type: DataTypes.STRING },
    url: { type: DataTypes.STRING } // Path to file
});

const Link = sequelize.define('Link', {
    name: { type: DataTypes.STRING, allowNull: false },
    url: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    color: { type: DataTypes.STRING },
    bg: { type: DataTypes.STRING }
});

const Message = sequelize.define('Message', {
    name: { type: DataTypes.STRING },
    email: { type: DataTypes.STRING },
    message: { type: DataTypes.TEXT }
});

const initDb = async () => {
    await sequelize.sync({ force: false }); // Set to true to reset DB
    console.log('Database synced');

    // Seed initial data if empty
    const courseCount = await Course.count();
    if (courseCount === 0) {
        await Course.bulkCreate([
            { title: 'Barashada ChatGPT', description: 'Baro sida loo isticmaalo ChatGPT.', category: 'ChatGPT', icon: 'MessageSquare', color: 'bg-green-100 dark:bg-green-900/30' },
            { title: 'Gemini Advanced', description: 'Fahmo awoodda Google Gemini.', category: 'Gemini', icon: 'Cpu', color: 'bg-blue-100 dark:bg-blue-900/30' },
        ]);
    }
};

module.exports = { sequelize, Course, Video, File, Link, Message, initDb };
