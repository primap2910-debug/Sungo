import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Servicesdetails from './pages/Servicesdetails.jsx';
import Project from './pages/Project.jsx';
import Project404 from './pages/Project404.jsx';
import Bloggrid from './pages/Bloggrid.jsx';
import Blogdetails from './pages/Blogdetails.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path='/Servicesdetails' element={<Servicesdetails />} />
        <Route path='/Project' element={<Project />} />
        <Route path='/Project404' element={<Project404 />} />
        <Route path='/Bloggrid' element={<Bloggrid />} />
        <Route path='/Blogdetails' element={<Blogdetails />} />
        <Route path='/Contact' element={<Contact />} />

      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
