const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { initDb, Course, Video, File, Link, Message } = require('./models');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, 'uploads/videos');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// Initialize DB
initDb();

// Serve static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Root route
app.get('/', (req, res) => {
    res.send('SomaTech Backend is Running!');
});

// Upload Route
app.post('/api/upload/video', upload.single('video'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }
    // Return URL relative to server root
    const videoUrl = `/uploads/videos/${req.file.filename}`;
    res.json({ url: videoUrl });
});

// --- API Routes ---

// Courses
app.get('/api/courses', async (req, res) => {
    const courses = await Course.findAll();
    res.json(courses);
});

app.post('/api/courses', async (req, res) => {
    const course = await Course.create(req.body);
    res.json(course);
});

app.delete('/api/courses/:id', async (req, res) => {
    await Course.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
});

// Videos
app.get('/api/videos', async (req, res) => {
    const videos = await Video.findAll();
    res.json(videos);
});

app.post('/api/videos', async (req, res) => {
    const video = await Video.create(req.body);
    res.json(video);
});

app.delete('/api/videos/:id', async (req, res) => {
    await Video.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
});

// Files
app.get('/api/files', async (req, res) => {
    const files = await File.findAll();
    res.json(files);
});

app.post('/api/files', async (req, res) => {
    const file = await File.create(req.body);
    res.json(file);
});

app.delete('/api/files/:id', async (req, res) => {
    await File.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
});

// Links
app.get('/api/links', async (req, res) => {
    const links = await Link.findAll();
    res.json(links);
});

app.post('/api/links', async (req, res) => {
    const link = await Link.create(req.body);
    res.json(link);
});

app.delete('/api/links/:id', async (req, res) => {
    await Link.destroy({ where: { id: req.params.id } });
    res.json({ success: true });
});

// Messages
app.post('/api/contact', async (req, res) => {
    const message = await Message.create(req.body);
    res.json({ success: true, message });
});

app.get('/api/messages', async (req, res) => {
    const messages = await Message.findAll();
    res.json(messages);
});

// Dashboard Stats
app.get('/api/stats', async (req, res) => {
    const stats = {
        courses: await Course.count(),
        videos: await Video.count(),
        files: await File.count(),
        links: await Link.count(),
        messages: await Message.count()
    };
    res.json(stats);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
