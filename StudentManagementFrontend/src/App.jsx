import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import ViewStudent from './pages/ViewStudent';

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Top Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<AddStudent />} />
            <Route path="/edit/:id" element={<EditStudent />} />
            <Route path="/view/:id" element={<ViewStudent />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <footer className="py-3 mt-5 bg-white border-top">
          <div className="container text-center text-muted small">
            <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2">
              <div>
                <span>&copy; {new Date().getFullYear()} Student Management System. All rights reserved.</span>
              </div>
              <div>
                <span className="badge bg-light text-secondary border">
                  API Connected: <code className="text-primary">http://localhost:8080/students</code>
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
