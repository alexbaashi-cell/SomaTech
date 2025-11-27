import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Courses from './pages/Courses';
import VideoLibrary from './pages/VideoLibrary';
import Files from './pages/Files';
import UsefulLinks from './pages/UsefulLinks';
import About from './pages/About';
import Contact from './pages/Contact';

// Admin Imports
import AdminLayout from './components/AdminLayout';
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ManageCourses from './pages/admin/ManageCourses';
import ManageVideos from './pages/admin/ManageVideos';
import ManageFiles from './pages/admin/ManageFiles';
import ManageLinks from './pages/admin/ManageLinks';
import ViewMessages from './pages/admin/ViewMessages';

function App() {
  return (
    <Router>
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<ManageCourses />} />
          <Route path="videos" element={<ManageVideos />} />
          <Route path="files" element={<ManageFiles />} />
          <Route path="links" element={<ManageLinks />} />
          <Route path="messages" element={<ViewMessages />} />
        </Route>

        {/* Public Routes */}
        <Route
          path="*"
          element={
            <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/courses" element={<Courses />} />
                  <Route path="/videos" element={<VideoLibrary />} />
                  <Route path="/files" element={<Files />} />
                  <Route path="/links" element={<UsefulLinks />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
