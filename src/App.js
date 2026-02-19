import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Navbar from './components/Navbar/Navbar';
import About from './Pages/About/About';
import Footer from './components/Footer/Footer'
import Contact from './Pages/Contact/Contact';
import Plantas from './Pages/Plantas/Plantas'
import Blogs from './Pages/Blogs/Blogs';
import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path='/plantas' element={<Plantas/>}/>
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
