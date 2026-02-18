import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        
        {/* FIXED NAVBAR */}
        <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center">
                <a href="#hero" className="text-2xl font-bold text-blue-600">
                  VA Masterclass
                </a>
              </div>
              
              {/* Desktop Menu */}
              <div className="hidden md:flex space-x-8">
                <a href="#hero" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">Home</a>
                <a href="#features" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">Benefits</a>
                <a href="#about" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">About</a>
                <a href="#courses" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition">Courses</a>
                <a href="#contact" className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition">Contact</a>
              </div>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        {/* We add padding-top so the content isn't hidden behind the fixed navbar */}
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </div>
        
      </div>
    </Router>
  );
}

export default App;